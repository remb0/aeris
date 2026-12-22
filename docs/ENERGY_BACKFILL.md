# Import historical fan energy

An administrator can send the following message to the Home Assistant WebSocket API after selecting a cumulative energy meter in AERIS. Use the actual config entry ID and the currently configured meter entity. Check that the historical readings cover the same physical meter.

```json
{
  "id": 1,
  "type": "aeris/mutate",
  "entry_id": "ENTRY_ID",
  "action": "energy_backfill",
  "data": {
    "meter": "sensor.example_energy",
    "apply": false,
    "rows": [
      {
        "start": "2025-01-01T10:00:00Z",
        "end": "2025-01-01T11:00:00Z",
        "amount": 0.01,
        "quality": "reconstructed_hourly"
      }
    ]
  }
}
```

Export the existing CSV and take a backup first. Supply interval consumption in kWh. Compute it from consecutive counter readings on the same meter (reconstructed_meter) or from hourly statistics (reconstructed_hourly). Exclude unavailable spans without a reliable delta, meter resets, and any consumption already recorded. Do not infer the distribution of a delta across multiple gaps.

Review the returned count and kWh. To commit, resend with a new message ID and apply set to true. Each request accepts 1–1000 rows and revalidates the whole batch. Identical records are skipped. Conflicts invalidate the batch. The operation cannot displace existing records from the 20,000-interval window. Normal retention still applies as new readings arrive.

Verify via aeris/read with view csv. Repeating the preview should now return zero additions. The import does not modify Home Assistant Recorder, grant control, or change the learning context.
