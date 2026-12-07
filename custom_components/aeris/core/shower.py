"""Bounded shower inference: positive occupancy plus independent wet evidence.

No OFF transition counts as movement. Water is whole-house flow, so it never
establishes a shower by itself. Older external detection remains unvalidated.
"""

from .models import finite


class Shower:
    def __init__(self, data=None):
        self.data = dict(data) if isinstance(data, dict) else {}

    def finish_event(self, now, reason):
        event = self.data.get("event")
        if event:
            event.update(ended=now, reason=reason)
            event["qualified"] = (
                reason not in ("observation_gap", "shower_maximum_reached", "settings_changed")
                and event.get("samples", 0) >= 3
                and event.get("fan_samples", 0) >= 3
            )
            self.data["events"] = (self.data.get("events", []) + [event])[-100:]
            self.data["event"] = None

    def update(self, now, *, motion, area_motion, flow, hot, humidity, rise, settings, fan=None):
        d = self.data
        if d.get("checked") is not None and (now < d["checked"] or now - d["checked"] > 600):
            self.finish_event(d["checked"], "observation_gap")
            d["started"] = None
            d["candidate"] = None
            d["last_motion"] = None
            d["last_area"] = None
        d["checked"] = now
        if motion is True:
            d["last_motion"] = now
        if area_motion is True:
            d["last_area"] = now

        def recent(key):
            return d.get(key) is not None and 0 <= now - d[key] <= settings["shower_motion_minutes"] * 60

        bathroom_recent = recent("last_motion")
        area_recent = recent("last_area")
        has_motion = bathroom_recent or area_recent
        hot = finite(hot, -40, 100)
        flow = finite(flow, 0, 1000)
        rise = finite(rise, -100, 100)
        warm = hot is not None and hot >= settings["shower_hot_threshold"]
        flowing = flow is not None and flow >= settings["shower_min_flow"]
        rising = rise is not None and rise >= settings["shower_rise_threshold"]
        wet = warm and ((bathroom_recent and (flowing or rising)) or area_recent and rising)
        quiet = (flow is not None and flow < 0.5) and (rise is None or rise <= 0)
        if d.get("latched"):
            d["reset_since"] = (d.get("reset_since") or now) if quiet and not has_motion else None
            if d.get("reset_since") is not None and now - d["reset_since"] >= 120:
                d["latched"] = False
                d["reset_since"] = None
        reason = "awaiting_motion" if not has_motion else "awaiting_wet_evidence"
        if d.get("started") is None:
            d["candidate"] = (d.get("candidate") or now) if wet and not d.get("latched") else None
            if d.get("candidate") is not None and now - d["candidate"] >= 30:
                d["started"] = now
                d["event"] = {
                    "started": now,
                    "ended": None,
                    "samples": 0,
                    "fan_samples": 0,
                    "peak_humidity": humidity,
                    "fan_min": None,
                    "fan_max": None,
                    "evidence": "motion_supported_inference",
                    "qualified": False,
                }
                d["candidate"] = None
                d["baseline"] = humidity
                d["quiet_since"] = None
                d["no_motion_since"] = None
                reason = "motion_supported_shower"
        if d.get("started") is not None:
            d["quiet_since"] = (d.get("quiet_since") or now) if not flowing and not rising else None
            d["no_motion_since"] = (d.get("no_motion_since") or now) if not has_motion else None
            maximum = now - d["started"] >= settings["shower_max_minutes"] * 60
            no_motion = d.get("no_motion_since") is not None and now - d["no_motion_since"] >= 120
            no_water = d.get("quiet_since") is not None and now - d["quiet_since"] >= settings["shower_stop_minutes"] * 60
            if maximum or no_motion or no_water:
                reason = "shower_maximum_reached" if maximum else "shower_no_recent_motion" if no_motion else "shower_wet_evidence_ended"
                self.finish_event(now, reason)
                d.update(ended=now, started=None, candidate=None, last_reason=reason)
                if maximum:
                    d["latched"] = True
            else:
                reason = "motion_supported_shower"
        active = d.get("started") is not None
        if active and (event := d.get("event")):
            rh = finite(humidity, 0, 100)
            if rh is not None:
                event["samples"] += 1
                event["peak_humidity"] = max(event.get("peak_humidity") or rh, rh)
            stage = finite(fan, 0, 100)
            if stage is not None:
                event["fan_samples"] += 1
                event["fan_min"] = min(event["fan_min"] if event["fan_min"] is not None else stage, stage)
                event["fan_max"] = max(event["fan_max"] if event["fan_max"] is not None else stage, stage)
        baseline = finite(d.get("baseline"))
        drying = (
            not active
            and d.get("ended") is not None
            and now - d["ended"] < settings["shower_dry_minutes"] * 60
            and humidity is not None
            and baseline is not None
            and humidity > baseline + 2
        )
        return {
            "active": active,
            "status": "Douchen" if active else "Nadrogen" if drying else "Normaal",
            "reason": reason,
            "evidence": "motion_supported_inference",
            "motion_recent": has_motion,
            "bathroom_motion_recent": bathroom_recent,
            "water_flowing": flowing,
            "humidity_rising": rising,
            "hot_water": warm,
            "started": d.get("started"),
            "last_motion": max(d.get("last_motion") or 0, d.get("last_area") or 0) or None,
            "maximum_minutes": settings["shower_max_minutes"],
            "latched": bool(d.get("latched")),
            "scope": "whole_house_water_not_shower_meter",
        }
