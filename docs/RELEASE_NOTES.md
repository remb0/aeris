# v0.6.0-beta.1

- New Analysis tab: today, two days, week or month with paging. It shows humidity within limits, showers, extra ventilation, drying time and energy against the previous period, a zoomable timeline, a daily rhythm and time per stage.
- AERIS keeps its own history for 92 days: exact stage and shower periods plus hourly humidity and energy. This no longer depends on Recorder filters or retention. The last 72 hours are taken over automatically.
- Administrators can complete older history from what Home Assistant still keeps. Nothing already observed is overwritten and Recorder data is never changed.
- Optional second controller for one fan, for example two ESPHome devices. AERIS compares both and can operate either by hand. Automatic control still uses only the first device.
- Calmer Plan page: current situation and stage buttons first, explanations on demand. Savings moved into Analysis.
- The panel now requests only the visible history window instead of 72 hours every 30 seconds.
