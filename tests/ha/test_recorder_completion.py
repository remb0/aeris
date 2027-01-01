from datetime import timedelta

import pytest
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.components.recorder.common import async_wait_recording_done

from custom_components.aeris.recorder import reconstruct

from .test_analysis import two_controllers


@pytest.fixture(autouse=True)
def custom(recorder_mock, enable_custom_integrations):
    pass


@pytest.mark.asyncio
async def test_completion_reads_stages_and_hourly_statistics(hass, freezer):
    from homeassistant.components.recorder.statistics import async_import_statistics

    now = dt_util.utcnow().replace(minute=30, second=0, microsecond=0)
    for hours, state in ((5, "Stand 1"), (4, "Stand 3"), (3, "Stand 1")):
        freezer.move_to(now - timedelta(hours=hours))
        hass.states.async_set("sensor.mirror", state)
        await hass.async_block_till_done()
    freezer.move_to(now)
    start = now.replace(minute=0) - timedelta(hours=3)
    async_import_statistics(
        hass,
        {
            "has_mean": True,
            "mean_type": 1,
            "has_sum": False,
            "name": None,
            "source": "recorder",
            "statistic_id": "sensor.example_humidity",
            "unit_of_measurement": "%",
            "unit_class": None,
        },
        [{"start": start, "mean": 65, "min": 60, "max": 72}],
    )
    await async_wait_recording_done(hass)
    entry, c, _ = await two_controllers(hass)
    result = await reconstruct(c, 30, "sensor.mirror")
    assert (result["humidity_hours"], result["stage_runs"]) == (1, 3)
    assert [r["v"] for r in c.long_history.runs if r["k"] == "stage"][:3] == ["Stand 1", "Stand 3", "Stand 1"]
    again = await reconstruct(c, 30, "sensor.mirror")
    assert (again["humidity_hours"], again["stage_runs"]) == (0, 0)
    await hass.config_entries.async_unload(entry.entry_id)
