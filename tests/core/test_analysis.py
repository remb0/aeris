from datetime import UTC, datetime

import pytest

from custom_components.aeris.core.analysis import HOUR, RETENTION_DAYS, History, analyse, stage_number

STAGES = ["Stand 1", "Stand 2", "Stand 3", "Stand 4"]
ZONE = "Europe/Amsterdam"
NOON = datetime(2027, 1, 1, 11, tzinfo=UTC).timestamp()


def row(at, *, humidity=50, stage="Stand 1", second="Speed 1", shower=False):
    return {
        "at": at,
        "zone": "bath",
        "humidity": humidity,
        "actual_stage": stage,
        "second_stage": second,
        "shower": shower,
        "shower_evidence": "motion_supported_inference",
    }


def run(rows, **kwargs):
    history = History()
    history.seed(rows, kwargs.pop("records", []), 60, 70)
    options = {"period": "today", "back": 0, "now": NOON, "timezone": ZONE, **kwargs}
    return history, analyse(history, rows, [], "bath", STAGES, **options)


def test_labels_of_both_controllers_map_to_the_same_stage():
    assert stage_number("Stand 3", STAGES) == stage_number("Speed 3") == stage_number("3.0") == 3
    # A timed boost, unknown or off state is not comparable and must not count as a stage.
    assert [stage_number(v) for v in ("High 10 min", "Onbekend", "Uit", None)] == [None] * 4


def test_period_totals_use_measured_time_and_count_boost_and_shower_once():
    start = NOON - HOUR
    rows = []
    for i in range(61):
        boost = 20 <= i < 40
        rows.append(row(start + i * 60, humidity=75 if boost else 50, stage="Stand 3" if boost else "Stand 1", shower=20 <= i < 30))
    _, result = run(rows)
    total = result["summary"]
    assert total["stages"] == {"Stand 1": 2400, "Stand 3": 1200}
    assert (total["boosts"], total["boost_seconds"], total["showers"], total["shower_seconds"]) == (1, 1200, 1, 600)
    assert (total["humidity"]["wet"], total["humidity"]["dry"], total["humidity"]["peak"]) == (1200, 2400, 75)
    # Twelve hours have passed since midnight, one was measured.
    assert total["coverage"] == pytest.approx(1 / 12)
    assert result["previous"] is None


def test_gap_and_missing_values_stay_unknown():
    _, result = run([row(NOON - 7200), row(NOON - 7140), row(NOON - 60, humidity=None), row(NOON)])
    assert result["summary"]["stage_seconds"] == 120
    assert result["summary"]["humidity"]["seconds"] == 60
    today = result["rhythm"][0]["hours"]
    assert today[9]["boost"] is None and today[10]["boost"] == 0


def test_old_shower_detection_is_not_reported_as_a_shower():
    rows = [{**row(NOON - 120 + i * 60, shower=True), "shower_evidence": None} for i in range(3)]
    assert run(rows)[1]["summary"]["showers"] is None


def test_second_controller_difference_ignores_sync_delay():
    rows = []
    for i in range(61):
        # One minute late after a change, and later fifteen minutes really different.
        second = "Speed 1" if i < 21 else "Speed 3" if i < 45 else "Speed 4"
        rows.append(row(NOON - 3600 + i * 60, stage="Stand 1" if i < 20 else "Stand 3", second=second))
    controllers = run(rows)[1]["summary"]["controllers"]
    assert controllers["compared"] == 3600 and controllers["different"] == 900
    assert [(s["primary"], s["second"]) for s in controllers["spans"]] == [("Stand 3", "Speed 4")]


def test_history_survives_a_restart_and_is_bounded():
    history, _ = run([row(NOON - 120), row(NOON - 60), row(NOON)])
    restored = History(history.dump())
    assert restored.dump() == history.dump() and not restored.empty
    restored.prune(NOON + (RETENTION_DAYS + 1) * 86400)
    assert restored.empty
    assert History({"runs": [{"k": "stage"}, None], "humidity": {"x": 1}}).empty


def test_recorder_completion_only_fills_time_before_own_observations_and_is_repeatable():
    history, _ = run([row(NOON - 120), row(NOON - 60), row(NOON)])
    states = [(NOON - 7200, "Stand 1"), (NOON - 3600, None), (NOON - 1800, "Stand 3"), (NOON - 90, "Stand 1")]
    assert history.add_past_runs("stage", "bath", states, NOON) == 2
    assert [(r["v"], r["s"] - NOON, r["e"] - NOON) for r in history.runs if r["k"] == "stage"] == [
        ("Stand 1", -7200, -3600),
        ("Stand 3", -1800, -120),
        ("Stand 1", -120, 0),
    ]
    assert history.add_past_runs("stage", "bath", states, NOON) == 0
    hours = [(NOON - 2 * HOUR, 65, 60, 72)]
    assert history.add_past_humidity("bath", hours, 60, 70) == 1
    assert history.add_past_humidity("bath", hours, 60, 70) == 0


def test_energy_keeps_unknown_cost_apart():
    records = [
        {"start": datetime.fromtimestamp(NOON - 1800, UTC).isoformat(), "amount": 0.02, "cost": 0.005},
        {"start": datetime.fromtimestamp(NOON - 1200, UTC).isoformat(), "amount": 0.02, "cost": None},
        {"start": datetime.fromtimestamp(NOON - 600, UTC).isoformat(), "amount": None, "cost": None},
    ]
    energy = run([], records=records)[1]["summary"]["energy"]
    assert energy == {"kwh": pytest.approx(0.04), "cost": pytest.approx(0.005), "priced_share": pytest.approx(0.5)}


def test_periods_page_back_and_survive_daylight_saving():
    now = datetime(2026, 10, 26, 11, tzinfo=UTC).timestamp()
    history = History()
    result = analyse(history, [], [], "bath", STAGES, period="two_days", back=0, now=now, timezone=ZONE)
    assert datetime.fromtimestamp(result["start"], UTC).isoformat() == "2026-10-24T22:00:00+00:00"
    assert len(result["rhythm"]) == 7
    older = analyse(history, [], [], "bath", STAGES, period="two_days", back=1, now=now, timezone=ZONE)
    assert older["end"] == result["start"]
    with pytest.raises(ValueError):
        analyse(history, [], [], "bath", STAGES, period="year", back=0, now=now, timezone=ZONE)
