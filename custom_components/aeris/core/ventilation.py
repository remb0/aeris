"""Humidity physics and stateful hysteretic drying, never below base airflow."""

from __future__ import annotations

import math
from dataclasses import dataclass

from .models import finite


def psychrometrics(temperature: float | None, rh: float | None) -> dict:
    temperature = finite(temperature, -40, 70)
    rh = finite(rh, 0, 100)
    if temperature is None or rh is None:
        return {"absolute_humidity": None, "dew_point": None}
    vapor = rh / 100 * 6.112 * math.exp(17.62 * temperature / (243.12 + temperature))
    absolute = 216.7 * vapor / (273.15 + temperature)
    log = math.log(max(vapor / 6.112, 1e-12))
    return {"absolute_humidity": round(absolute, 3), "dew_point": round(243.12 * log / (17.62 - log), 3) if rh > 0 else None}


@dataclass
class Drying:
    boosted_at: float | None = None
    dry_since: float | None = None
    last_percentage: float = 0
    last_change: float | None = None
    shower_active: bool = False
    after_shower: bool = False
    spent: bool = False

    @classmethod
    def restore(cls, saved):
        """Continue a running boost after a restart instead of forgetting it halfway."""
        known = cls()
        if isinstance(saved, dict):
            for key, default in vars(known).copy().items():
                value = saved.get(key, default)
                if isinstance(default, bool):
                    setattr(known, key, value is True)
                else:
                    setattr(known, key, default if value is None else finite(value, 0))
        return known

    def evaluate(
        self,
        settings: dict,
        now: float,
        *,
        rh: float | None,
        gradient: float | None,
        shower: bool | None,
        co2: float | None,
        voc: float | None,
        cooking: bool | None,
        manual: bool,
        actual: float | None,
        outside_absolute: float | None,
        inside_absolute: float | None,
        drying: bool | None = None,
    ) -> dict:
        base = max(10, settings["base_percentage"])
        high = max(base, settings["boost_percentage"])
        # Manual override never sends a physical change, including in otherwise automatic mode.
        if manual:
            self.dry_since = None
            return {"desired": max(base, actual or base), "reason": "manual_override", "blocked": "manual_override"}
        # Only a new confirmed shower starts another window. Unknown is not an end.
        new_shower = shower is True and not self.shower_active
        if shower is not None:
            self.shower_active = shower
        if rh is None and co2 is None and voc is None and shower is not True and cooking is not True:
            self.dry_since = None
            desired = max(base, settings["fallback_percentage"])
            reason = "missing_sensors"
        else:
            air_bad = (co2 is not None and co2 >= settings["co2_high"]) or (voc is not None and voc >= settings["voc_high"])
            over = rh is not None and rh >= settings["humidity_high"]
            relative = settings.get("drying_end") == "until_shower_dry"
            if not over:
                self.spent = False
            if relative:
                # High humidity alone starts one bounded boost; afterwards it must first drop below the limit.
                over = over and self.boosted_at is None and not self.spent
            wet = shower is True or cooking is True or over or (gradient is not None and gradient >= settings["humidity_rise"])
            if wet or air_bad:
                if self.boosted_at is None or new_shower:
                    self.boosted_at = now
                    self.after_shower = False
                self.after_shower = self.after_shower or shower is True
                self.dry_since = None
                desired = high
                reason = "air_quality" if air_bad else "shower_or_humidity"
            elif self.boosted_at is not None:
                elapsed = now - self.boosted_at
                if relative:
                    dry = (
                        shower is False and drying is not True and (self.after_shower or rh is not None and rh < settings["humidity_high"])
                    )
                else:
                    dry = rh is not None and rh <= settings["humidity_low"] and shower is False
                dry = dry and (co2 is None or co2 <= settings["co2_low"]) and (voc is None or voc <= settings["voc_low"])
                if dry and self.dry_since is None:
                    self.dry_since = now
                if not dry:
                    self.dry_since = None
                if (
                    elapsed >= settings["boost_min_minutes"] * 60
                    and self.dry_since is not None
                    and now - self.dry_since >= settings["dry_confirm_minutes"] * 60
                ):
                    self.boosted_at = None
                    self.dry_since = None
                    self.spent = True
                    desired = base
                    reason = "dry"
                elif relative and elapsed >= settings["boost_max_minutes"] * 60:
                    self.boosted_at = None
                    self.dry_since = None
                    self.spent = True
                    desired = base
                    reason = "boost_limit_check_sensors"
                elif elapsed >= settings["boost_max_minutes"] * 60:
                    # Exhausted timed boost cannot suppress ongoing unhealthy air.
                    desired = max(base, settings["fallback_percentage"])
                    reason = "boost_limit_check_sensors"
                else:
                    desired = high
                    reason = "drying"
            else:
                desired = base
                reason = "base_ventilation"
        if self.last_change is not None and now - self.last_change < settings["min_switch_seconds"] and desired < self.last_percentage:
            desired = self.last_percentage
            reason = "minimum_switch_interval"
        if desired != self.last_percentage:
            self.last_change = now
            self.last_percentage = desired
        return {
            "desired": desired,
            "reason": reason,
            "blocked": None,
            "outdoor_dries": None if outside_absolute is None or inside_absolute is None else outside_absolute < inside_absolute,
            "boost_seconds": None if self.boosted_at is None else max(0, now - self.boosted_at),
        }


def heat_loss(airflow_m3_h: float, inside: float, outside: float, recovery: float) -> float:
    """Sensible ventilation heat loss W; excludes latent load and infiltration."""
    if finite(airflow_m3_h, 0, 5000) is None or finite(recovery, 0, 1) is None:
        raise ValueError("airflow")
    return 0.34 * airflow_m3_h * max(0, inside - outside) * (1 - recovery)


def shared_demand(zones: list[dict]) -> None:
    """One whole-house ventilator must also respond to zones without an actuator.

    This is only proposal arbitration. Existing manual overrides remain blocked;
    the final physical safety gate is still mandatory.
    """
    usable = [z for z in zones if z.get("control_enabled", True) and finite(z.get("decision", {}).get("desired"), 0, 100) is not None]
    for zone in usable:
        selected = zone.get("control_zones", [])
        sources = [z for z in usable if not selected or z["id"] in selected]
        if not sources or not zone.get("actuator"):
            continue
        demanding = max(sources, key=lambda z: z["decision"]["desired"])
        decision = zone["decision"]
        if decision.get("blocked") != "manual_override":
            decision["desired"] = demanding["decision"]["desired"]
            decision["reason"] = demanding["decision"]["reason"]
            decision["source_zone"] = demanding["id"]
