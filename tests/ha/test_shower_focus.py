import pytest

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_shower_focus_ignores_other_rooms_and_co2_but_keeps_manual_and_shadow_guards(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    hass.states.async_set("sensor.example_humidity", "40", {"unit_of_measurement": "%"})
    hass.states.async_set("binary_sensor.motion", "off")
    hass.states.async_set("sensor.co2", "2500", {"unit_of_measurement": "ppm"})
    hass.states.async_set("sensor.attic_humidity", "99", {"unit_of_measurement": "%"})
    zone = {**c.settings["zones"][0], "co2": "sensor.co2"}
    await c.set_settings(
        {
            "zones": [zone, {"id": "attic", "name": "Attic", "humidity": "sensor.attic_humidity"}],
            "ventilation_focus": "shower_first",
            "shower_zone": "living",
            "shower_motion_sources": ["binary_sensor.motion"],
            "shower_detection_mode": "motion_supported",
        }
    )
    assert c.data["zones"][0]["decision"]["reason"] == "base_ventilation"
    assert c.data["zones"][0]["co2"] == 2500
    assert c.data["zones"][1]["decision"]["desired"] == c.settings["boost_percentage"]
    assert c.data["zones"][1]["decision"]["blocked"] == "observation_only"
    assert not c.gate.armed and c.mode == "shadow"
    assert not (await c.request("living", c.settings["base_percentage"]))["sent"]
    await hass.config_entries.async_unload(entry.entry_id)
