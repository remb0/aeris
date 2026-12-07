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
