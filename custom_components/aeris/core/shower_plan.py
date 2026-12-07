"""Conditional drying plan from measured humidity and fan; no clock-based pre-activation."""


def drying_stages(now, points, actual, desired, decision, settings, shower):
    if (
        shower is not False
        or actual is None
        or desired is None
        or abs(actual - desired) > 10
        or decision.get("reason") not in ("drying", "dry")
    ):
        return []
    from datetime import UTC, datetime

    def parse(value):
        return datetime.fromisoformat(value).timestamp()

    safe = next((parse(p["at"]) for p in points if p.get("high", 101) <= settings["humidity_low"]), None)
    if safe is None:
        return []
    remaining = max(0, settings["boost_min_minutes"] * 60 - (decision.get("boost_seconds") or 0))
    switch = max(safe + settings["dry_confirm_minutes"] * 60, now + remaining)
    horizon = max(switch + 600, now + 3600)
    return [
        {"at": datetime.fromtimestamp(at, UTC).isoformat(), "percentage": value, "kind": "conditional", "reason": "drying_at_unchanged_fan"}
        for at, value in ((now, actual), (switch, settings["base_percentage"]), (horizon, settings["base_percentage"]))
    ]


def learning_report(events, active):
    usable = [e for e in events if e.get("qualified")]
    return {
        "events": events[-20:],
        "active": active,
        "qualified_events": len(usable),
        "routine_ready": False,
        "routine_reason": "validate_detection_and_drying_first",
        "clock_activation": False,
    }
