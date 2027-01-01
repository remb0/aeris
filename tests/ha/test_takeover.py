from datetime import timedelta
from types import SimpleNamespace

import pytest
from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from custom_components.aeris.conflicts import conflicting_controllers, ownership_report

from .test_integration import setup

STAGES = ["Stand 1", "Stand 2", "Stand 3", "Stand 4"]


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


async def bathroom(hass, **settings):
    """A stage select that really follows commands, as the ESPHome device does."""
    entry = await setup(hass)
    c = entry.runtime_data
    calls = []

    async def select(call):
        calls.append(call.data["option"])
        hass.states.async_set("select.fan", call.data["option"], {"options": STAGES}, context=call.context)

    hass.services.async_register("select", "select_option", select)
    hass.states.async_set("select.fan", "Stand 1", {"options": STAGES})
    hass.states.async_set("binary_sensor.motion", "off")
    zone = {
        "id": "living",
        "name": "Bath",
        "humidity": "sensor.example_humidity",
        "actuator": "select.fan",
        "select_options": STAGES,
        "external_controller": "none",
        "ownership_reviewed": True,
    }
    await c.set_settings(
        {
            "zones": [zone],
            "shower_zone": "living",
            "shower_detection_mode": "motion_supported",
            "shower_motion_sources": ["binary_sensor.motion"],
            "ventilation_focus": "shower_first",
            "resume_control": True,
            "boost_percentage": 75,
            "drying_end": "until_shower_dry",
            **settings,
        }
    )
    await hass.async_block_till_done()
    c.manual_holds.clear()
    return entry, c, calls


def humidity(hass, value):
    hass.states.async_set("sensor.example_humidity", str(value), {"unit_of_measurement": "%"})


@pytest.mark.asyncio
async def test_controls_a_stage_that_has_not_changed_for_hours(hass, freezer):
    entry, c, calls = await bathroom(hass)
    await c.set_control("without_notifications")
    assert calls == []
    freezer.tick(timedelta(hours=5))
    humidity(hass, 85)
    await c.async_refresh()
    assert calls == ["Stand 3"]
    await hass.async_block_till_done()
    await c.async_refresh()
    assert c.data["control_health"] == {"ok": True, "reasons": [], "granted": "without_notifications"}
    assert not c.manual_holds
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_resumes_after_reload_only_when_sources_are_back(hass):
    entry, c, calls = await bathroom(hass)
    await c.set_control("without_notifications")
    assert await hass.config_entries.async_unload(entry.entry_id)
    hass.states.async_set("select.fan", "unavailable")
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    c = entry.runtime_data
    assert not c.gate.armed and c.mode == "shadow"
    assert hass.states.get("binary_sensor.aeris_control_active").state == "off"
    hass.states.async_set("select.fan", "Stand 1", {"options": STAGES})
    await c.async_refresh()
    assert c.gate.armed and c.mode == "automatic"
    humidity(hass, 85)
    await c.async_refresh()
    assert calls == ["Stand 3"]
    await c.set_control("shadow")
    await hass.config_entries.async_unload(entry.entry_id)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    await entry.runtime_data.async_refresh()
    assert not entry.runtime_data.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_without_the_setting_a_restart_still_revokes(hass):
    entry, c, _ = await bathroom(hass, resume_control=False)
    await c.set_control("without_notifications")
    await hass.config_entries.async_unload(entry.entry_id)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    await entry.runtime_data.async_refresh()
    assert not entry.runtime_data.gate.armed and entry.runtime_data.granted == "shadow"
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_settings_keep_control_but_mode_and_import_revoke(hass):
    entry, c, _ = await bathroom(hass)
    await c.set_control("without_notifications")
    await c.set_settings({"humidity_low": 58})
    await c.async_refresh()
    assert c.gate.armed
    await c.set_settings({"humidity_low": 57}, keep_control=False)
    await c.async_refresh()
    assert not c.gate.armed
    await c.set_control("without_notifications")
    await hass.services.async_call("select", "select_option", {"option": "x"}, blocking=True)  # Unrelated device.
    c.revoke()
    await c.async_refresh()
    assert not c.gate.armed
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_failed_command_reports_lost_control_and_recovers(hass, freezer):
    entry, c, calls = await bathroom(hass, notification_service="notify.mobile_app_phone")
    messages, broken = [], True

    async def notify(call):
        messages.append(call.data["message"])

    async def select(call):
        if broken:
            raise HomeAssistantError("offline")
        calls.append(call.data["option"])

    hass.services.async_register("notify", "mobile_app_phone", notify)
    hass.services.async_register("select", "select_option", select)
    await c.set_control("without_notifications")
    humidity(hass, 85)
    await c.async_refresh()
    assert not c.gate.armed and not c.data["control_health"]["ok"]
    for _ in range(12):
        freezer.tick(60)
        humidity(hass, 85)
        await c.async_refresh()
    assert len(messages) == 1
    broken = False
    for _ in range(8):
        freezer.tick(60)
        humidity(hass, 85)
        await c.async_refresh()
    assert calls and calls[-1] == "Stand 3"
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_new_shower_ends_an_older_lower_choice_only(hass):
    entry, c, _ = await bathroom(hass)
    now = dt_util.utcnow().timestamp()
    c.manual_holds["living"] = {"value": 25, "since": now - 600, "until": now + 6000, "source": "manual_user"}
    c.end_hold_for_shower(None)
    assert c.manual_holds
    c.end_hold_for_shower(now - 900)  # Chosen during this shower.
    assert c.manual_holds
    c.end_hold_for_shower(now)
    assert not c.manual_holds
    c.manual_holds["living"] = {"value": 100, "since": now - 600, "until": now + 6000, "source": "manual_user"}
    c.end_hold_for_shower(now)
    assert c.manual_holds
    c.settings["shower_ends_hold"] = False
    c.manual_holds["living"]["value"] = 25
    c.end_hold_for_shower(now)
    assert c.manual_holds
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_fallback_and_reviewed_references_do_not_block_but_a_new_owner_does(hass):
    entry, c, _ = await bathroom(hass)
    zone = c.settings["zones"][0]
    direct = {"actions": [{"action": "select.select_option", "target": {"entity_id": "select.fan"}}]}
    dynamic = {"actions": [{"action": "select.select_option", "target": {"entity_id": "{{ x }}"}}]}
    configs = {"automation.net": direct, "automation.bbq": dynamic}
    hass.data["automation"] = SimpleNamespace(get_entity=lambda e: SimpleNamespace(raw_config=configs[e]))
    hass.states.async_set("automation.net", "on")
    hass.states.async_set("automation.bbq", "on")
    assert (await ownership_report(hass, "select.fan", zone))["blocked"]
    reviewed = {**zone, "fallback_controllers": ["automation.net"], "accepted_controllers": ["automation.bbq"]}
    report = await ownership_report(hass, "select.fan", reviewed)
    assert not report["blocked"] and report["fallback"] == ["automation.net"]
    assert not await conflicting_controllers(hass, "select.fan", reviewed)
    configs["automation.later"] = dynamic
    hass.states.async_set("automation.later", "on")
    report = await ownership_report(hass, "select.fan", reviewed)
    assert report["uncertain"] == ["automation.later"] and not report["blocked"]
    configs["automation.later"] = direct
    assert (await ownership_report(hass, "select.fan", reviewed))["blocked"]
    del hass.data["automation"]
    hass.states.async_remove("automation.bbq")
    hass.states.async_remove("automation.later")
    # A change by the safety net is no manual wish; the same change by anyone else is.
    c.settings["zones"][0]["fallback_controllers"] = ["automation.net"]
    run = Context()
    hass.states.async_set("automation.net", "on", {"n": 1}, context=run)
    hass.states.async_set("select.fan", "Stand 3", {"options": STAGES}, context=run)
    await hass.async_block_till_done()
    assert not c.manual_holds
    # After a delay the run ends with another context, before the fan confirms with the context of the run.
    hass.states.async_set("automation.net", "on", {"n": 0}, context=Context())
    hass.states.async_set("select.fan", "Stand 1", {"options": STAGES}, context=run)
    await hass.async_block_till_done()
    assert not c.manual_holds
    hass.states.async_set("select.fan", "Stand 2", {"options": STAGES}, context=Context())
    await hass.async_block_till_done()
    assert c.manual_holds["living"]["value"] == 50
    await hass.config_entries.async_unload(entry.entry_id)
