"""Authenticated HA WebSocket interface; all mutations require an administrator."""

from __future__ import annotations

import csv
import io

from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .compat import vol
from .const import DOMAIN
from .core.analysis import PERIODS, RETENTION_DAYS
from .core.fields import FIELDS
from .core.history import merge_records, plan_energy_backfill
from .core.models import finite
from .core.settings import InvalidSettings, import_config
from .dates import normalize_dates
from .setup_view import discover, settings_impact

HISTORY_FIELDS = (
    "at",
    "zone",
    "temperature",
    "humidity",
    "humidity_target",
    "actual",
    "actual_stage",
    "second_stage",
    "desired",
    "shower",
    "shower_status",
    "shower_evidence",
    "water_flow",
)


@callback
def register_commands(hass):
    websocket_api.async_register_command(hass, read)
    websocket_api.async_register_command(hass, mutate)
    websocket_api.async_register_command(hass, preview)


def coordinator(hass, entry_id):
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None or entry.domain != DOMAIN or not getattr(entry, "runtime_data", None):
        raise HomeAssistantError("integration_not_loaded")
    return entry.runtime_data


def notification_example(hass):
    """Use the same message for the preview and the delivery test."""
    dutch = hass.config.language.lower().startswith("nl")
    return {
        "title": "Aeris · Test",
        "message": "Voorbeeld: Aeris adviseert hogere ventilatie tijdens het douchen."
        if dutch
        else "Example: Aeris recommends higher ventilation during a shower.",
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/read",
        vol.Optional("entry_id"): str,
        vol.Optional("view", default="snapshot"): vol.In(
            ["snapshot", "settings", "csv", "diagnostics", "setup", "decision_log", "analysis"]
        ),
        vol.Optional("hours"): vol.All(vol.Coerce(float), vol.Range(min=1, max=72)),
        vol.Optional("zone"): str,
        vol.Optional("period", default="week"): vol.In(list(PERIODS)),
        vol.Optional("back", default=0): vol.All(int, vol.Range(min=0, max=RETENTION_DAYS)),
    }
)
@websocket_api.async_response
async def read(hass, connection, msg):
    try:
        if "entry_id" not in msg:
            entries = hass.config_entries.async_loaded_entries(DOMAIN)
            connection.send_result(msg["id"], {"entries": [{"id": e.entry_id, "title": e.title} for e in entries]})
            return
        c = coordinator(hass, msg["entry_id"])
        if msg["view"] == "decision_log":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            result = {"status": c.decision_log_status(), "rows": c.decision_log.data["rows"]}
        elif msg["view"] == "setup":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            result = discover(hass)
        elif msg["view"] == "settings":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            result = {
                "fields": FIELDS,
                "settings": c.settings,
                "timezone": str(dt_util.get_default_time_zone()),
                "notification_example": notification_example(hass),
                "notification_services": [
                    "notify." + s for s in hass.services.async_services().get("notify", {}) if s.startswith("mobile_app_")
                ],
                "config": {"domain": DOMAIN, "version": 1, "settings": c.settings},
            }
        elif msg["view"] == "analysis":
            zones = c.settings["zones"]
            default = c.settings["shower_zone"] or next((z["id"] for z in zones if z.get("actuator")), zones[0]["id"] if zones else "")
            result = c.analysis(msg.get("zone") or default, msg["period"], msg["back"])
        elif msg["view"] == "diagnostics":
            from .diagnostics import async_get_config_entry_diagnostics

            result = await async_get_config_entry_diagnostics(hass, c.entry)
        elif msg["view"] == "csv":
            if not connection.user.is_admin:
                connection.send_error(msg["id"], "unauthorized", "Administrator required")
                return
            out = io.StringIO()
            keys = ["id", "start", "end", "amount", "cost", "quality"]
            writer = csv.DictWriter(out, fieldnames=keys, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(c.records)
            result = {"csv": out.getvalue()}
        else:
            result = {**(c.data or {}), "proposals": c.proposal_list(dt_util.utcnow())}
            if "hours" in msg:
                # The panel refreshes every 30 seconds: send only the visible window and fields.
                since = dt_util.utcnow().timestamp() - msg["hours"] * 3600
                result["history"] = [{k: r.get(k) for k in HISTORY_FIELDS} for r in result.get("history", []) if r["at"] >= since]
        connection.send_result(msg["id"], result)
    except (HomeAssistantError, ValueError) as err:
        connection.send_error(msg["id"], "not_loaded", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): DOMAIN + "/mutate",
        vol.Required("entry_id"): str,
        vol.Required("action"): vol.In(
            [
                "decision_delivery",
                "settings",
                "import",
                "reset",
                "override",
                "clear_override",
                "request",
                "approve",
                "mode",
                "reconstruct",
                "energy_backfill",
                "control",
                "test_notification",
                "test_proposal",
                "respond",
                "resume_zone",
            ]
        ),
        vol.Optional("data", default={}): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def mutate(hass, connection, msg):
    try:
        c = coordinator(hass, msg["entry_id"])
        data = msg["data"]
        action = msg["action"]
        result: dict[str, object] = {"ok": True}
        if action == "decision_delivery":
            result = await c.resolve_decision_delivery(data.get("record_id"), data.get("choice"))
        elif action == "resume_zone":
            zone = data.get("zone")
            if not any(z["id"] == zone for z in c.settings["zones"]):
                raise HomeAssistantError("unknown_zone")
            c.manual_holds.pop(zone, None)
            c.note("manual_control_resumed", zone=zone)
            await c.async_request_refresh()
        elif action == "control":
            await c.set_control(data.get("control"))
        elif action == "test_notification":
            service = data.get("service")
            prefix = "notify.mobile_app_"
            if not isinstance(service, str) or not service.startswith(prefix):
                raise HomeAssistantError("notification_service_unavailable")
            name = service.removeprefix("notify.")
            if not hass.services.has_service("notify", name):
                raise HomeAssistantError("notification_service_unavailable")
            await hass.services.async_call(
                "notify",
                name,
                notification_example(hass),
                blocking=True,
                context=connection.context(msg),
            )
        elif action == "test_proposal":
            await c.async_request_refresh()
            result = await c.create_proposal(data.get("zone"), simulation=True)
            c.async_update_listeners()
        elif action == "respond":
            result = await c.respond(data.get("id"), data.get("choice"))
        elif action == "settings":
            await c.set_settings(data)
        elif action == "import":
            document = {**data, "settings": normalize_dates(data.get("settings", {}))}
            await c.set_settings(import_config(document, DOMAIN), keep_control=False)
        elif action == "reset":
            from .core.settings import defaults

            await c.set_settings(defaults(), keep_control=False)
        elif action in ("override", "clear_override"):
            zone = data.get("zone")
            known = any(z["id"] == zone for z in c.settings["zones"])
            if not known:
                raise HomeAssistantError("unknown_zone")
            if action == "override":
                value = finite(
                    data.get("value"),
                    max(5, c.settings.get("min_temperature", 5)) if DOMAIN == "thermis" else c.settings["base_percentage"],
                    c.settings.get("max_temperature", 100),
                )
                duration = finite(data.get("minutes"), 1, 1440)
                if value is None or duration is None:
                    raise HomeAssistantError("invalid_override")
                c.overrides[zone] = {"value": value, "until": dt_util.utcnow().timestamp() + duration * 60}
            else:
                c.overrides.pop(zone, None)
            c.note(action, zone=zone)
            await c.async_request_refresh()
        elif action == "energy_backfill":
            if not data.get("meter") or data["meter"] != c.settings.get("energy_meter"):
                raise ValueError("meter_mismatch")
            rows = data.get("rows")
            additions = plan_energy_backfill(c.records, rows, dt_util.utcnow())
            apply = data.get("apply") is True
            if apply and additions:
                c.records = merge_records(c.records, additions)
                c.note("energy_backfill", count=len(additions))
                await c.save()
            result = {
                "applied": apply,
                "additions": len(additions),
                "kwh": round(sum(row["amount"] for row in additions), 9),
                "total_records": len(c.records),
            }
        elif action == "reconstruct":
            from .recorder import reconstruct

            days = finite(data.get("days", 30), 1, 365)
            if days is None:
                raise HomeAssistantError("invalid_days")
            result = await reconstruct(c, int(days), data.get("stage_source", ""))
            await c.async_request_refresh()
        elif action == "mode":
            if data.get("mode") not in ("monitoring", "shadow", "advice", "automatic", "paused"):
                raise HomeAssistantError("invalid_mode")
            # This API does not arm a controller. Shadow cannot be bypassed by selecting automatic.
            c.mode = data["mode"]
            c.revoke()
            c.note("mode_changed", mode=c.mode)
            await c.async_request_refresh()
        else:
            value = finite(data.get("value"), 0, 100)
            if value is None:
                raise HomeAssistantError("invalid_value")
            result = await c.request(data.get("zone"), value, approved=False)
        connection.send_result(msg["id"], result)
    except InvalidSettings as err:
        connection.send_error(msg["id"], "invalid_settings", str(err.errors))
    except (HomeAssistantError, ValueError, TypeError) as err:
        connection.send_error(msg["id"], "invalid_request", str(err))


@websocket_api.websocket_command({vol.Required("type"): DOMAIN + "/preview", vol.Required("entry_id"): str, vol.Required("data"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def preview(hass, connection, msg):
    try:
        c = coordinator(hass, msg["entry_id"])
        connection.send_result(msg["id"], settings_impact(c.settings, msg["data"]))
    except InvalidSettings as err:
        connection.send_error(msg["id"], "invalid_settings", str(err.errors))
    except (HomeAssistantError, ValueError, TypeError) as err:
        connection.send_error(msg["id"], "invalid_request", str(err))
