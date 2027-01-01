from copy import deepcopy
from dataclasses import asdict

import pytest

from custom_components.aeris.core.settings import InvalidSettings, defaults, keeps_control, validate
from custom_components.aeris.core.ventilation import Drying


def evaluate(dry, now, *, rh=50, shower=False, drying=False, gradient=0, **settings):
    options = {**defaults(), "drying_end": "until_shower_dry", "humidity_low": 60, "humidity_high": 70, **settings}
    return dry.evaluate(
        options,
        now,
        rh=rh,
        gradient=gradient,
        shower=shower,
        co2=None,
        voc=None,
        cooking=False,
        manual=False,
        actual=25,
        outside_absolute=None,
        inside_absolute=None,
        drying=drying,
    )


def test_relative_drying_returns_to_base_although_house_is_above_the_limit():
    dry = Drying()
    base = defaults()["base_percentage"]
    assert evaluate(dry, 0, rh=80, shower=True)["desired"] == defaults()["boost_percentage"]
    assert evaluate(dry, 1500, rh=75, drying=True)["reason"] == "drying"
    evaluate(dry, 1560, rh=71)
    done = evaluate(dry, 1860, rh=71)
    assert (done["desired"], done["reason"]) == (base, "dry")
    # Still above the limit: no second boost until the house has been below it.
    assert evaluate(dry, 4000, rh=71)["desired"] == base
    assert evaluate(dry, 4060, rh=65)["desired"] == base
    assert evaluate(dry, 4120, rh=72)["reason"] == "shower_or_humidity"


def test_relative_drying_is_bounded_and_a_new_shower_always_boosts():
    dry = Drying()
    evaluate(dry, 0, rh=75)
    assert evaluate(dry, 3500, rh=75)["desired"] == defaults()["boost_percentage"]
    assert evaluate(dry, 3700, rh=75)["desired"] == defaults()["base_percentage"]
    assert evaluate(dry, 4100, rh=75, shower=True)["desired"] == defaults()["boost_percentage"]


def test_absolute_drying_keeps_its_existing_behaviour():
    dry = Drying()
    evaluate(dry, 0, rh=80, shower=True, drying_end="until_humidity_low")
    assert evaluate(dry, 3700, rh=65, drying_end="until_humidity_low")["desired"] == defaults()["fallback_percentage"]


def test_boost_continues_after_a_restart_and_bad_storage_is_ignored():
    dry = Drying()
    evaluate(dry, 100, rh=80, shower=True)
    restored = Drying.restore(asdict(dry))
    assert restored == dry
    assert evaluate(restored, 400, rh=75, drying=True)["reason"] == "drying"
    assert Drying.restore({"boosted_at": "x", "spent": 1, "last_percentage": None}) == Drying()
    assert Drying.restore(None) == Drying()


def test_only_an_unchanged_controlled_device_keeps_persistent_control():
    zone = {"id": "bath", "actuator": "select.fan", "external_controller": "none", "ownership_reviewed": True}
    before = validate({"zones": [zone], "resume_control": True})
    renamed = validate({"zones": [{**zone, "name": "Bath"}]}, before)
    assert keeps_control(before, renamed)
    for changed in ({"actuator": "select.other"}, {"ownership_reviewed": False}, {"fallback_controllers": ["automation.net"]}):
        assert not keeps_control(before, validate({"zones": [{**zone, **changed}]}, before))
    assert not keeps_control(before, validate({"resume_control": False}, before))
    assert not keeps_control(validate({"resume_control": False}, before), before)
    assert not keeps_control(before, validate({"pause_enabled": True}, before))


@pytest.mark.parametrize("value", ["automation.a", ["light.a"], ["automation.a", "automation.a"], [3], ["automation.a"] * 201])
def test_controller_lists_are_validated(value):
    with pytest.raises(InvalidSettings):
        validate({"zones": [{"id": "bath", "fallback_controllers": deepcopy(value)}]})
