from datetime import UTC, datetime

import pytest
from aeris_core.history import merge_records, plan_energy_backfill

NOW = datetime(2026, 1, 2, tzinfo=UTC)
ROW = {"start": "2026-01-01T01:00:00Z", "end": "2026-01-01T02:00:00Z", "amount": 0.01, "quality": "reconstructed_meter"}


def test_adjacent_preserves_existing_and_repeat_is_noop():
    old = [{"id": "old", "start": "2026-01-01T00:00:00Z", "end": ROW["start"], "amount": 2, "cost": 3}]
    new = plan_energy_backfill(old, [ROW, ROW], NOW)
    assert len(new) == 1 and new[0]["cost"] is None
    combined = merge_records(old, new)
    assert old[0] in combined
    assert not plan_energy_backfill(combined, [ROW], NOW)
    with pytest.raises(ValueError, match="record_conflict"):
        plan_energy_backfill(combined, [dict(ROW, amount=3)], NOW)


@pytest.mark.parametrize(
    "change",
    [
        {"start": "2026-01-01T02:30:00+01:00"},
        {"amount": -1},
        {"amount": "nan"},
        {"quality": "measured"},
        {"cost": 1},
        {"end": "2026-01-03T00:00:00Z"},
        {"start": "2026-01-01T01:30:00"},
        {"end": ROW["start"]},
    ],
)
def test_invalid_or_overlapping_batch_rejected(change):
    with pytest.raises(ValueError):
        plan_energy_backfill([], [ROW, {**ROW, **change}], NOW)


def test_capacity_guard():
    with pytest.raises(ValueError, match="would_evict_history"):
        plan_energy_backfill([{"id": "old", "start": ROW["start"], "end": ROW["end"]}] * 20000, [ROW], NOW)
