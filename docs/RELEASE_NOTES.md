# v0.3.0-beta.1

Settings are saved before refresh and explicitly flushed on unload and Home Assistant shutdown. Only deviations from defaults are stored; each panel field offers a draft reset to its displayed default. Saving or restarting always revokes automatic physical authority. Manual pause and observation state persist.

Optional **Vacation when nobody is home** uses the home zone person count: automatic after 24 hours empty, off on return, disabled by default. Unknown location cannot establish absence. Manual and scheduled vacation remain available.

Source counts now show complete groups in green with a check. Controller summaries show actual owners; unresolved possible writers remain visible under Diagnostics. They still block unsafe automatic control.

Optional motion-supported shower inference requires positive movement and independent wet evidence. It has a stop timeout and a maximum duration, with restart protection against stuck occupancy. Old external shower history is retained as unassessed rather than retrospectively presented as verified showers. New evidence is recorded for future diagnosis.

Inspection sources and CV comparison graphs preserve additional bathroom context without including those sensors in the control average. An explicit manual four-stage selector operates the existing ventilation selector only after a user click. Long-lived textual shower status is no longer treated as a stale physical reading.

Validation uses isolated HA fixtures and fictitious browser data; no household actuators are exercised. New observations are needed for calibration. Existing automations, meters, settings and Recorder history survive installation. Models do not imply demonstrated savings.

Before updating, export configuration and derived history. For rollback, import the pre-update settings while v0.3 is loaded, then reinstall v0.2.0-beta.1 and restart. Added store fields are optional; retain exported journal data before downgrading. Code updates need a Home Assistant restart; panel setting changes apply immediately after Save.
