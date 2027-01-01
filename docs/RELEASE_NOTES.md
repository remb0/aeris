# v0.7.0-beta.1

- Takeover checklist in the panel: what is still needed before AERIS can control the fan safely.
- Optional: resume the authority you chose after a restart, a temporary failure or an ordinary settings change. Off by default. Importing, another device or choosing Shadow always revokes it.
- Review automations and scripts whose target AERIS cannot determine. A proven other controller always keeps blocking.
- Declare an automation as safety net. `binary_sensor.aeris_control_active` tells it when AERIS is not controlling. Its changes are no longer treated as manual control.
- A phone notification when granted control has not worked for ten minutes.
- Fix: a stage that had not changed for 30 minutes counted as stale, so AERIS refused every command. Only an unavailable device blocks now.
- An open bathroom window no longer blocks ventilation commands.
- A new shower ends an older, lower manual choice. A choice made during the shower stays in force.
- New option to return to base once the bathroom has dried compared with before the shower. The existing behaviour stays the default.
- A running boost continues after a restart.

Also new since v0.5.1-beta.6 (from v0.6.0-beta.1):

- New Analysis tab: today, two days, week or month with paging. It shows humidity within limits, showers, extra ventilation, drying time and energy against the previous period, a zoomable timeline, a daily rhythm and time per stage.
- AERIS keeps its own history for 92 days: exact stage and shower periods plus hourly humidity and energy. This no longer depends on Recorder filters or retention. The last 72 hours are taken over automatically.
- Administrators can complete older history from what Home Assistant still keeps. Nothing already observed is overwritten and Recorder data is never changed.
- Optional second controller for one fan, for example two ESPHome devices. AERIS compares both and can operate either by hand. Automatic control still uses only the first device.
- Calmer Plan page: current situation and stage buttons first, explanations on demand. Savings moved into Analysis.
- The panel now requests only the visible history window instead of 72 hours every 30 seconds.
