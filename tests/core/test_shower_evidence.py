from aeris_core.settings import defaults
from aeris_core.shower import Shower


def tick(detector, at, **kwargs):
    args = dict(motion=False, area_motion=False, flow=5.0, hot=40.0, humidity=70.0, rise=1.0, settings=defaults())
    args.update(kwargs)
    return detector.update(at, **args)


def test_warm_water_and_flow_without_motion_never_start_a_shower():
    detector = Shower()
    for now in range(1000, 1000 + 6 * 3600, 60):
        assert tick(detector, now)["active"] is False


def test_off_transition_is_not_positive_motion_and_upstairs_requires_humidity_rise():
    detector = Shower()
    assert tick(detector, 1000, motion=False, area_motion=True, rise=0)["active"] is False
    assert tick(detector, 1060, motion=False, area_motion=False, rise=0)["active"] is False


def test_positive_motion_and_independent_wet_evidence_debounce_then_end_without_motion():
    detector = Shower()
    assert tick(detector, 1000, motion=True)["active"] is False
    assert tick(detector, 1060, motion=True)["active"] is True
    for now in range(1120, 1601, 60):
        result = tick(detector, now)
    assert result["active"] is False
    assert result["status"] != "Douchen"


def test_maximum_latches_even_if_a_stuck_occupancy_sensor_keeps_reporting_on():
    detector = Shower()
    settings = defaults()
    settings["shower_max_minutes"] = 5
    tick(detector, 1000, motion=True, settings=settings)
    assert tick(detector, 1060, motion=True, settings=settings)["active"] is True
    for now in range(1120, 1800, 60):
        result = tick(detector, now, motion=True, settings=settings)
    assert result["active"] is False and result["latched"]
    assert tick(detector, 1860, motion=True, settings=settings)["active"] is False


def test_restart_or_long_gap_does_not_invent_continuing_presence():
    detector = Shower()
    tick(detector, 1000, motion=True)
    tick(detector, 1060, motion=True)
    restored = Shower(detector.data)
    assert tick(restored, 5000, motion=False, area_motion=False)["active"] is False


def test_water_ending_stops_even_when_someone_remains_in_the_bathroom():
    detector = Shower()
    tick(detector, 1000, motion=True)
    tick(detector, 1060, motion=True)
    for now in range(1120, 1361, 60):
        result = tick(detector, now, motion=True, flow=0, rise=-0.2)
    assert result["active"] is False


def test_event_history_retains_real_fan_measurements_and_rejects_observation_gaps():
    detector = Shower()
    tick(detector, 1000, motion=True, fan=25)
    for now in range(1060, 1301, 60):
        tick(detector, now, motion=True, fan=75)
    for now in range(1360, 1601, 60):
        tick(detector, now, motion=True, flow=0, rise=-0.2, fan=75)
    event = detector.data["events"][-1]
    assert event["qualified"] and event["fan_min"] == 75 and event["fan_max"] == 75
    restored = Shower(detector.data)
    assert restored.data["events"] == detector.data["events"]
    tick(restored, 2000, motion=True, fan=25)
    tick(restored, 2060, motion=True, fan=25)
    tick(restored, 5000, motion=False, fan=None)
    assert restored.data["events"][-1]["reason"] == "observation_gap"
    assert not restored.data["events"][-1]["qualified"]


def test_a_missing_fan_measurement_does_not_become_a_zero_or_qualified_training_event():
    detector = Shower()
    tick(detector, 1000, motion=True)
    for now in range(1060, 1301, 60):
        tick(detector, now, motion=True)
    for now in range(1360, 1601, 60):
        tick(detector, now, motion=True, flow=0, rise=-0.2)
    event = detector.data["events"][-1]
    assert not event["qualified"] and event["fan_min"] is None
