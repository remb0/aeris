import pytest
from homeassistant.util import dt as dt_util

from custom_components.aeris.core.settings import InvalidSettings

from .test_integration import setup


@pytest.fixture(autouse=True)
def custom(enable_custom_integrations):
    pass


async def two_controllers(hass):
    entry = await setup(hass)
    c = entry.runtime_data
    options = ["Stand 1", "Stand 2", "Stand 3", "Stand 4"]
    hass.states.async_set("select.wired", "Stand 3", {"options": options})
    hass.states.async_set("select.radio", "Speed 3", {"friendly_name": "Radio"})
    zone = {**c.settings["zones"][0], "actuator": "select.wired", "select_options": options}
    await c.set_settings({"zones": [zone]})
    return entry, c, zone


@pytest.mark.asyncio
async def test_second_controller_is_compared_but_never_commanded_or_relearned(hass):
    entry, c, zone = await two_controllers(hass)
    context = c.learning_context
    await c.set_settings({"zones": [{**zone, "second_actuator": "select.radio"}]})
    await c.async_refresh()
    assert c.learning_context == context
    assert c.data["zones"][0]["second"] == {"entity": "select.radio", "name": "Radio", "state": "Speed 3", "agrees": True}
    assert c.observations[-1]["second_stage"] == "Speed 3"
    hass.states.async_set("select.radio", "Speed 1")
    await c.async_refresh()
    assert c.data["zones"][0]["second"]["agrees"] is False
    # A change on the second controller is no manual override of the first one.
    assert not c.manual_holds
    hass.states.async_set("select.radio", "High 10 min")
    await c.async_refresh()
    assert c.data["zones"][0]["second"]["agrees"] is None
    for invalid in ("select.wired", "light.lamp", 3):
        with pytest.raises(InvalidSettings):
            await c.set_settings({"zones": [{**zone, "second_actuator": invalid}]})
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_analysis_and_trimmed_history_over_websocket(hass, hass_ws_client):
    entry, c, _ = await two_controllers(hass)
    now = dt_util.utcnow().timestamp()
    c.observations.appendleft({**c.observations[-1], "at": now - 7200})
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "aeris/read", "entry_id": entry.entry_id, "view": "analysis", "period": "week"})
    result = (await client.receive_json())["result"]
    assert result["zone"] == "living" and result["limits"] == {"low": 60, "high": 70}
    await client.send_json({"id": 2, "type": "aeris/read", "entry_id": entry.entry_id, "view": "analysis", "zone": "nope"})
    assert (await client.receive_json())["success"] is False
    await client.send_json({"id": 3, "type": "aeris/read", "entry_id": entry.entry_id, "hours": 1})
    history = (await client.receive_json())["result"]["history"]
    assert history and all(r["at"] > now - 3700 and "learning_context" not in r for r in history)
    # Without a window older panels still receive everything.
    await client.send_json({"id": 4, "type": "aeris/read", "entry_id": entry.entry_id})
    assert "learning_context" in (await client.receive_json())["result"]["history"][0]
    await hass.config_entries.async_unload(entry.entry_id)


@pytest.mark.asyncio
async def test_long_history_is_stored_on_unload_and_restored(hass, hass_storage):
    entry, c, _ = await two_controllers(hass)
    c.long_history.add_past_humidity("living", [(1798800000, 65, 60, 70)], 60, 70)
    await hass.config_entries.async_unload(entry.entry_id)
    assert hass_storage[f"aeris.{entry.entry_id}.analysis"]["data"]["humidity"]
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert "living|1798800000" in entry.runtime_data.long_history.humidity
    await hass.config_entries.async_unload(entry.entry_id)
