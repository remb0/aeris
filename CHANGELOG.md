# Changelog

## v0.6.0-beta.1

- New Analysis tab: today, two days, week or month with paging. It shows humidity within limits, showers, extra ventilation, drying time and energy against the previous period, a zoomable timeline, a daily rhythm and time per stage.
- AERIS keeps its own history for 92 days: exact stage and shower periods plus hourly humidity and energy. This no longer depends on Recorder filters or retention. The last 72 hours are taken over automatically.
- Administrators can complete older history from what Home Assistant still keeps. Nothing already observed is overwritten and Recorder data is never changed.
- Optional second controller for one fan, for example two ESPHome devices. AERIS compares both and can operate either by hand. Automatic control still uses only the first device.
- Calmer Plan page: current situation and stage buttons first, explanations on demand. Savings moved into Analysis.
- The panel now requests only the visible history window instead of 72 hours every 30 seconds.

## v0.5.1-beta.6

- Restart boost timing on the next confirmed shower and require fresh dry confirmation after sensor fallback or manual override.

## v0.5.1-beta.5

- Administrators can preview and append reconstructed fan energy intervals via the AERIS WebSocket API. Existing records stay intact. The import rejects overlaps, conflicting IDs and batches that would evict history.
- Reconstructed intervals carry a source label. AERIS leaves their cost unknown and excludes them from measured coverage.
- This maintenance release builds on beta.4. Installing it alone does not import data or change ventilation settings.

## v0.5.1-beta.4 — 2026-12-11

- Explain calculated advice, proposed target, observed state and blockers in the decision log. Combine matching advice and targets and label missing targets explicitly.

## 0.5.1-beta.3 — 2026-12-10

- Flexible time-range selector on the timeline.
- Settings now show a phone notification preview and allow administrators to test the selected destination.
- A local decision log explains changes in advice, effective proposals and blockers, including in Shadow Mode.

## 0.5.1-beta.2 — 2026-12-08

- Rebuild the bundled panel with Vite 8.4.1 and update frontend test and lint dependencies.
- Pin the updated GitHub Actions to immutable commits.
- No changes to Home Assistant configuration, migrations, physical authority or control behavior.

## 0.1.0-beta.1 — 2026-12-07

Published and installed shadow-observation beta with built frontend. See PROJECT_STATUS.md for implemented scope, validation and substantial remaining work. Physical authority is locked; no calibrated savings claim.
