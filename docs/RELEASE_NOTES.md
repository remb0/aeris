# v0.4.0-beta.1

Plan and Ventilation are merged into one shower-focused Plan. A shared time axis shows relative humidity, evidence-supported shower spans and the observed ventilation stage as a step line. Stage changes and humidity forecasts are distinct; missing operation remains unknown. Water totals and comparison sources remain available under additional measurements without a primary water-flow graph. Manual ventilation, authority, overrides, proposals and action audit remain in the merged page.

An optional Shower and humidity first control phase limits advice to the selected shower room. CO₂, VOC, cooking, schedules and other room demands stay observed but do not change that phase’s advice. The default All factors retains prior behavior for existing installations; changing phase does not arm physical control. Ownership, freshness, manual priority and final dispatch guards still apply.

New motion-supported shower events retain humidity peaks and observed fan ranges. Interrupted or capped events and events without sufficient fan/humidity samples are excluded from qualified examples. Earlier unassessed shower history remains preserved. Qualified records establish observation coverage, not independently proven shower ground truth.

A return-to-base stage forecast appears only when the qualified drying model’s upper humidity bound crosses the low threshold, with confirmation and minimum boost time, at unchanged observed fan operation. It is conditional, not a command. Clock-based prediction of the next shower and autonomous pre-activation are not implemented in this phase; event collection supports their later validation. Other optimization factors remain a later commissioning phase.

Settings, observation history and physical authority rules are retained. Restart loads the update and leaves AERIS in Shadow, unarmed. For rollback, export configuration, reset the new control-phase field while v0.4 is loaded, then reinstall v0.3.0-beta.3 and restart. Additional optional event fields are ignored by the older code; preserve an event export before downgrading.
