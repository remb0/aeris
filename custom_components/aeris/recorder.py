"""Read long-term statistics through HA's executor; no database mutations."""

from __future__ import annotations

import re
from datetime import datetime, timedelta

from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .core.analysis import RETENTION_DAYS
from .core.models import finite
from .core.thermal_model import backtest, fit, weighted_degree_days


async def reconstruct_ventilation(coordinator, days: int, stage_source: str = "") -> dict:
    """Complete the local analysis history with what Home Assistant still has; repeat runs add nothing."""
    from homeassistant.components.recorder import get_instance, history
    from homeassistant.components.recorder.statistics import statistics_during_period
    from homeassistant.exceptions import HomeAssistantError

    if not isinstance(stage_source, str) or stage_source and re.fullmatch(r"(?:sensor|select)\.[a-z0-9_]+", stage_source) is None:
        raise HomeAssistantError("invalid_stage_source")
    hass, settings, local = coordinator.hass, coordinator.settings, coordinator.long_history
    if "recorder" not in hass.config.components:
        return {"supported": False, "reason": "recorder_unavailable"}
    now = dt_util.utcnow()
    start, end = now - timedelta(days=min(days, RETENTION_DAYS)), now.replace(minute=0, second=0, microsecond=0)
    instance = get_instance(hass)
    zones = [z for z in settings["zones"] if z.get("actuator") or z["id"] == settings["shower_zone"]]
    sources = {z["id"]: z.get("humidity_sources") or ([z["humidity"]] if z.get("humidity") else []) for z in zones}
    meter = settings["energy_meter"]
    wanted = {e for entities in sources.values() for e in entities} | ({meter} if meter else set())
    rows = (
        await instance.async_add_executor_job(
            statistics_during_period, hass, start, end, wanted, "hour", {"energy": "kWh"}, {"mean", "min", "max", "change"}
        )
        if wanted
        else {}
    )
    low, high = coordinator.humidity_limits()
    added = {"humidity_hours": 0, "stage_runs": 0, "second_runs": 0, "energy_hours": 0}

    def hour(row):
        return row["start"].timestamp() if isinstance(row["start"], datetime) else float(row["start"])

    for zone in zones:
        grouped: dict[float, list] = {}
        for entity in sources[zone["id"]]:
            for row in rows.get(entity, []):
                values = [finite(row.get(k), 0, 100) for k in ("mean", "min", "max")]
                if None not in values:
                    grouped.setdefault(hour(row), []).append(values)
        # Same quorum as live control: too few sources is no measurement.
        required = min(zone.get("minimum_sources", 1), len(sources[zone["id"]]) or 1)
        past = [
            (at, sum(v[0] for v in values) / len(values), min(v[1] for v in values), max(v[2] for v in values))
            for at, values in sorted(grouped.items())
            if len(values) >= required
        ]
        added["humidity_hours"] += local.add_past_humidity(zone["id"], past, low, high)
        options = zone.get("select_options", [])
        for kind, entity in (
            ("stage", zone.get("actuator") and (stage_source or zone["actuator"])),
            ("second", zone.get("second_actuator", "")),
        ):
            if not entity or entity.startswith("fan."):
                continue
            states = await instance.async_add_executor_job(
                lambda entity=entity: history.state_changes_during_period(hass, start, now, entity, no_attributes=True)
            )
            labels = [
                (
                    s.last_changed.timestamp(),
                    None
                    if s.state in ("unknown", "unavailable", "") or kind == "stage" and options and s.state not in options
                    else s.state,
                )
                for s in states.get(entity, [])
            ]
            added[kind + "_runs"] += local.add_past_runs(kind, zone["id"], labels, now.timestamp())
    usage = [(hour(r), amount) for r in rows.get(meter, []) if (amount := finite(r.get("change"), 0, 1000)) is not None]
    added["energy_hours"] = local.add_past_energy(usage)
    coordinator.note("history_reconstructed", **added)
    await coordinator.save_long_history()
    return {"supported": True, **added}


async def reconstruct(coordinator, days: int, stage_source: str = "") -> dict:
    if DOMAIN != "thermis":
        return await reconstruct_ventilation(coordinator, days, stage_source)
    from homeassistant.components.recorder import get_instance
    from homeassistant.components.recorder.statistics import statistics_during_period

    settings = coordinator.settings
    entities = {settings.get("gas_meter", ""), settings.get("outdoor_temperature", "")} - {""}
    if len(entities) != 2:
        return {"supported": True, "days": 0, "reason": "select_meter_and_outdoor"}
    # Today is incomplete. Native day period uses the HA timezone and handles DST.
    end = dt_util.start_of_local_day()
    start = end - timedelta(days=days)
    rows = await get_instance(coordinator.hass).async_add_executor_job(
        statistics_during_period, coordinator.hass, start, end, entities, "day", None, {"change", "mean"}
    )

    def date_key(value):
        at = value if isinstance(value, datetime) else dt_util.utc_from_timestamp(float(value))
        return dt_util.as_local(at).date().isoformat()

    gas = {date_key(r["start"]): r for r in rows.get(settings["gas_meter"], [])}
    outside = {date_key(r["start"]): r for r in rows.get(settings["outdoor_temperature"], [])}
    # LTS day means do not establish original sensor coverage: retain estimated quality.
    # Only explicit coverage may mark a day complete for fitting.
    output = []
    for day in sorted(gas.keys() & outside.keys()):
        amount = finite(gas[day].get("change"), 0, 1000)
        temperature = finite(outside[day].get("mean"), -60, 60)
        if amount is None or temperature is None:
            continue
        dd, weighted = weighted_degree_days(temperature, settings["degree_day_base"], int(day[5:7]))
        output.append(
            {
                "day": day,
                "gas": amount,
                "temperature": temperature,
                "dd": dd,
                "weighted_dd": weighted,
                "complete": False,
                "quality": "reconstructed_LTS_coverage_unverified",
                "cost": None,
            }
        )
    coordinator.model_days = output
    coordinator.note("history_reconstructed", days=len(output))
    await coordinator.save()
    return {
        "supported": True,
        "days": len(output),
        "model": fit(output, int(settings["minimum_model_days"]), int(settings["learning_days"])).__dict__,
        "backtest": backtest(output, int(settings["minimum_model_days"]), int(settings["learning_days"])),
        "note": "Historical tariffs and coverage are not inferred.",
    }
