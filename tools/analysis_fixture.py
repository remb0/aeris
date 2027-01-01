"""Write fictitious panel data with the real analysis code: python tools/analysis_fixture.py"""

import json
import math
import sys
from datetime import UTC, datetime
from pathlib import Path

ROOT = Path(__file__).parents[1]
sys.path.insert(0, str(ROOT))

from custom_components.aeris.core.analysis import History, analyse  # noqa: E402

STAGES = ["Stand 1", "Stand 2", "Stand 3", "Stand 4"]
now = datetime(2027, 1, 1, 14, 30, tzinfo=UTC).timestamp()
rows, records, episodes = [], [], []
for i in range(14 * 1440):
    at = now - (14 * 1440 - i) * 60
    day, minute = divmod(int(at // 60), 1440)
    begin = 390 + day * 37 % 80 if day % 3 else 1200
    since = minute - begin
    shower = 0 <= since < 9 + day % 6
    boosted = 0 <= since < 55 + day * 13 % 40
    if day % 7 == 2 and 600 < minute < 780:
        continue  # Show that a gap stays a gap.
    peak = 28 * (1 - math.exp(-since / 4)) if shower else 27 * math.exp(-(since - 10) / 22) if 0 <= since < 200 else 0
    stage = "Stand 3" if boosted else "Stand 1"
    late = day % 5 == 1 and 0 <= since - 20 < 12
    rows.append(
        {
            "at": at,
            "zone": "example_living",
            "humidity": 50 + 4 * math.sin(i / 400) + peak,
            "actual_stage": stage,
            "second_stage": "Speed 4" if late else stage.replace("Stand", "Speed"),
            "shower": shower,
            "shower_evidence": "motion_supported_inference",
        }
    )
    if i % 10 == 0:
        kwh = (30 if boosted else 9) / 6000
        records.append({"start": datetime.fromtimestamp(at, UTC).isoformat(), "amount": kwh, "cost": kwh * 0.27})
    if since == 0:
        episodes.append({"zone": "example_living", "complete": True, "dry_minutes": 38 + day % 9, "started": at})
history = History()
history.seed(rows, records, 60, 70)
result = analyse(history, rows, episodes, "example_living", STAGES, period="week", back=0, now=now, timezone="Europe/Amsterdam")
result |= {
    "limits": {"low": 60, "high": 70},
    "stage_options": STAGES,
    "primary": "Voorbeeld ventilator",
    "second": {"entity": "select.second", "name": "Tweede regelaar", "state": "Speed 1", "agrees": True},
}
target = ROOT / "frontend/e2e/analysis-fixture.json"
target.write_text(json.dumps(result, separators=(",", ":")) + "\n")
