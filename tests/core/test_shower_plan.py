from datetime import UTC, datetime

from aeris_core.settings import defaults
from aeris_core.shower_plan import drying_stages, learning_report


def test_return_to_base_requires_safe_upper_bound_and_unchanged_observed_fan():
    settings = defaults()
    now = 100000
    point = {"at": datetime.fromtimestamp(now + 600, UTC).isoformat(), "high": settings["humidity_low"]}
    decision = {"reason": "drying", "boost_seconds": 3600}
    assert drying_stages(now, [point], 25, 75, decision, settings, False) == []
    assert drying_stages(now, [point], 75, 75, decision, settings, True) == []
    assert drying_stages(now, [{**point, "high": 90}], 75, 75, decision, settings, False) == []
    result = drying_stages(now, [point], 75, 75, decision, settings, False)
    assert result[0]["percentage"] == 75 and result[1]["percentage"] == settings["base_percentage"]
    assert datetime.fromisoformat(result[1]["at"]).timestamp() >= now + 600 + settings["dry_confirm_minutes"] * 60


def test_qualified_events_do_not_claim_validated_routines_or_clock_activation():
    report = learning_report([{"qualified": True}] * 20, None)
    assert report["qualified_events"] == 20
    assert not report["routine_ready"] and not report["clock_activation"]
