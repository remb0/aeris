# v0.5.1-beta.5

- Administrators can preview and append reconstructed fan energy intervals via the AERIS WebSocket API. Existing records stay intact. The import rejects overlaps, conflicting IDs and batches that would evict history.
- Reconstructed intervals carry a source label. AERIS leaves their cost unknown and excludes them from measured coverage.
- This maintenance release builds on beta.4. Installing it alone does not import data or change ventilation settings.
