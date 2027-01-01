"""Compact long-lived history and period analysis, independent of recorder retention and filters.

Two shapes are kept: exact runs for states (stage, second controller, shower) and hourly buckets
for measurements (humidity, energy). Missing observations stay missing; nothing is filled with zero.
"""

from __future__ import annotations

import re
from datetime import datetime, timedelta
from statistics import median
from zoneinfo import ZoneInfo

from .history import local_day_bounds
from .models import finite

HOUR = 3600
MAXIMUM_GAP = 300
RETENTION_DAYS = 92
SYNC_SECONDS = 120  # Two controllers need a moment to report the same stage.
PERIODS = {"today": 1, "two_days": 2, "week": 7, "month": 30}
KINDS = ("stage", "second", "shower")


def stage_number(label, options=()):
    """One-based stage of a controller label, or None when the label has no comparable stage."""
    if not isinstance(label, str):
        return None
    if label in options:
        return options.index(label) + 1
    match = re.fullmatch(r"\D*(\d{1,2})(?:\.0)?", label.strip())
    return int(match[1]) if match else None


class History:
    def __init__(self, saved=None):
        saved = saved if isinstance(saved, dict) else {}
        self.runs = [r for r in saved.get("runs", []) if self.valid_run(r)]
        self.humidity = {k: v for k, v in saved.get("humidity", {}).items() if isinstance(v, dict) and finite(v.get("h")) is not None}
        self.energy = {k: v for k, v in saved.get("energy", {}).items() if isinstance(v, dict) and finite(v.get("h")) is not None}
        self.last: dict[str, dict] = {}
        self.open: dict[tuple[str, str], dict] = {}
        for run in self.runs:
            self.open[(run["k"], run["z"])] = run

    @staticmethod
    def valid_run(run):
        return (
            isinstance(run, dict)
            and run.get("k") in KINDS
            and isinstance(run.get("z"), str)
            and isinstance(run.get("v"), str)
            and finite(run.get("s")) is not None
            and finite(run.get("e")) is not None
            and run["e"] >= run["s"]
        )

    @property
    def empty(self):
        return not (self.runs or self.humidity or self.energy)

    def dump(self):
        return {"runs": self.runs, "humidity": self.humidity, "energy": self.energy}

    def _run(self, kind, zone, label, start, end):
        current = self.open.get((kind, zone))
        if label is None:
            self.open.pop((kind, zone), None)
            return
        if current and current["v"] == label and 0 <= start - current["e"] <= 1:
            current["e"] = end
            return
        run = {"k": kind, "z": zone, "v": label, "s": start, "e": end}
        self.runs.append(run)
        self.open[(kind, zone)] = run

    def observe(self, row, low, high):
        """Attribute the previous observation to the interval that this observation closes."""
        zone, at = row["zone"], row["at"]
        previous = self.last.get(zone)
        self.last[zone] = row
        if previous is None or not 0 < at - previous["at"] <= MAXIMUM_GAP:
            return
        start = previous["at"]
        self._run("stage", zone, previous.get("actual_stage"), start, at)
        self._run("second", zone, previous.get("second_stage"), start, at)
        supported = previous.get("shower_evidence") == "motion_supported_inference"
        shower = previous.get("shower") if supported else None
        self._run("shower", zone, None if shower is None else "on" if shower else "off", start, at)
        value = finite(previous.get("humidity"), 0, 100)
        if value is None:
            return
        while start < at:
            hour = int(start // HOUR) * HOUR
            end = min(at, hour + HOUR)
            self._humidity(zone, hour, end - start, value, value, value, low, high)
            start = end

    def _humidity(self, zone, hour, seconds, value, lowest, highest, low, high, estimated=False):
        b = self.humidity.setdefault(
            f"{zone}|{hour}", {"z": zone, "h": hour, "s": 0, "sum": 0, "lo": lowest, "hi": highest, "dry": 0, "raised": 0, "wet": 0}
        )
        b["s"] += seconds
        b["sum"] += value * seconds
        b["lo"], b["hi"] = min(b["lo"], lowest), max(b["hi"], highest)
        b["dry" if value <= low else "wet" if value >= high else "raised"] += seconds
        if estimated:
            b["est"] = True

    def add_energy(self, record):
        amount = finite(record.get("amount"), 0)
        if amount is None:
            return
        hour = int(datetime.fromisoformat(record["start"]).timestamp() // HOUR) * HOUR
        b = self.energy.setdefault(str(hour), {"h": hour, "kwh": 0, "cost": 0, "priced": 0})
        b["kwh"] += amount
        if finite(record.get("cost")) is not None:
            b["cost"] += record["cost"]
            b["priced"] += amount

    def seed(self, observations, records, low, high):
        for row in sorted(observations, key=lambda r: r["at"]):
            self.observe(row, low, high)
        for record in records:
            self.add_energy(record)

    def prune(self, now):
        cutoff = now - RETENTION_DAYS * 86400
        if self.runs and self.runs[0]["e"] < cutoff:
            self.runs = [r for r in self.runs if r["e"] >= cutoff]
        for buckets in (self.humidity, self.energy):
            for key in [k for k, b in buckets.items() if b["h"] < cutoff]:
                del buckets[key]

    def add_past_runs(self, kind, zone, rows, end):
        """Add recorder states only before what was observed here; repeating this adds nothing."""
        limit = min([end, *(r["s"] for r in self.runs if r["k"] == kind and r["z"] == zone)])
        added: list[dict] = []
        for index, (at, label) in enumerate(rows):
            until = min(limit, rows[index + 1][0] if index + 1 < len(rows) else limit)
            if label is None or until <= at:
                continue
            if added and added[-1]["v"] == label and added[-1]["e"] == at:
                added[-1]["e"] = until
            else:
                added.append({"k": kind, "z": zone, "v": label, "s": at, "e": until})
        self.runs = sorted([*added, *self.runs], key=lambda r: r["s"])
        return len(added)

    def add_past_humidity(self, zone, rows, low, high):
        added = 0
        for hour, mean, lowest, highest in rows:
            if f"{zone}|{int(hour)}" not in self.humidity:
                self._humidity(zone, int(hour), HOUR, mean, lowest, highest, low, high, estimated=True)
                added += 1
        return added

    def add_past_energy(self, rows):
        added = 0
        for hour, amount in rows:
            if str(int(hour)) not in self.energy:
                self.energy[str(int(hour))] = {"h": int(hour), "kwh": amount, "cost": 0, "priced": 0}
                added += 1
        return added


def differences(primary, second, options):
    """Seconds where two controllers report a different stage for longer than a normal sync delay."""
    compared = 0.0
    spans: list[dict] = []
    j = 0
    for a in primary:
        number = stage_number(a["v"], options)
        while j < len(second) and second[j]["e"] <= a["s"]:
            j += 1
        for b in second[j:]:
            if b["s"] >= a["e"]:
                break
            other = stage_number(b["v"])
            start, end = max(a["s"], b["s"]), min(a["e"], b["e"])
            if number is None or other is None or end <= start:
                continue
            compared += end - start
            if number != other:
                if spans and start - spans[-1]["e"] <= 1:
                    spans[-1]["e"] = end
                else:
                    spans.append({"s": start, "e": end, "primary": a["v"], "second": b["v"]})
    return compared, [s for s in spans if s["e"] - s["s"] >= SYNC_SECONDS]


def summarize(history, episodes, zone, options, start, end):
    """Totals of one period. Every share has its own measured seconds as denominator."""

    def clipped(kind):
        rows = [r for r in history.runs if r["k"] == kind and r["z"] == zone and r["e"] > start and r["s"] < end]
        return [{"v": r["v"], "s": max(start, r["s"]), "e": min(end, r["e"]), "began": r["s"] >= start} for r in rows]

    runs = {kind: clipped(kind) for kind in KINDS}
    hours = [b for b in history.humidity.values() if b["z"] == zone and start <= b["h"] < end]
    energy = [b for b in history.energy.values() if start <= b["h"] < end]
    base = options[0] if options else None
    stages: dict[str, float] = {}
    boosts, previous = 0, None
    for run in runs["stage"]:
        stages[run["v"]] = stages.get(run["v"], 0) + run["e"] - run["s"]
        if run["v"] != base and previous is not None and previous["v"] == base and run["s"] - previous["e"] <= MAXIMUM_GAP:
            boosts += 1
        previous = run
    seconds = sum(b["s"] for b in hours)
    measured = sum(stages.values())
    compared, spans = differences(runs["stage"], runs["second"], options)
    showers = [r for r in runs["shower"] if r["v"] == "on"]
    drying = [
        e["dry_minutes"]
        for e in episodes
        if e.get("zone") == zone
        and e.get("complete")
        and finite(e.get("dry_minutes"), 0) is not None
        and start <= e.get("started", 0) < end
    ]
    kwh, priced = sum(b["kwh"] for b in energy), sum(b["priced"] for b in energy)
    return {
        "humidity": {
            "seconds": seconds,
            "dry": sum(b["dry"] for b in hours),
            "raised": sum(b["raised"] for b in hours),
            "wet": sum(b["wet"] for b in hours),
            "mean": sum(b["sum"] for b in hours) / seconds if seconds else None,
            "peak": max((b["hi"] for b in hours), default=None),
            "estimated": any(b.get("est") for b in hours),
        },
        "stages": stages,
        "stage_seconds": measured,
        "boost_seconds": sum(v for k, v in stages.items() if k != base) if measured and base else None,
        "boosts": boosts if measured and base else None,
        "showers": sum(r["began"] for r in showers) if runs["shower"] else None,
        "shower_seconds": sum(r["e"] - r["s"] for r in showers),
        "drying": {"count": len(drying), "median_minutes": median(drying) if drying else None},
        "energy": {
            "kwh": kwh if energy else None,
            "cost": sum(b["cost"] for b in energy) if priced else None,
            "priced_share": priced / kwh if kwh else None,
        },
        "controllers": {"compared": compared, "different": sum(s["e"] - s["s"] for s in spans), "spans": spans[-10:]},
        "coverage": min(1, (measured or seconds) / (end - start)) if end > start else 0,
    }, runs


def rhythm(history, zone, options, days, timezone, now):
    """Minutes above base, with a shower, or too humid per local hour; unmeasured hours stay unknown."""
    zone_info = ZoneInfo(timezone)
    base = options[0] if options else None
    first = local_day_bounds(days[0], timezone)[0].timestamp()
    cells = {day: [{"boost": None, "shower": None, "wet": None} for _ in range(24)] for day in days}

    def add(at, key, minutes):
        local = datetime.fromtimestamp(at, zone_info)
        day = cells.get(local.date().isoformat())
        if day is not None:
            cell = day[local.hour]
            cell[key] = (cell[key] or 0) + minutes

    for run in history.runs:
        if run["z"] != zone or run["k"] == "second" or run["e"] <= first or run["k"] == "stage" and base is None:
            continue
        key = "boost" if run["k"] == "stage" else "shower"
        active = run["v"] != base if run["k"] == "stage" else run["v"] == "on"
        at, end = max(first, run["s"]), min(now, run["e"])
        while at < end:
            until = min(end, (int(at // HOUR) + 1) * HOUR)
            add(at, key, (until - at) / 60 if active else 0)
            at = until
    for bucket in history.humidity.values():
        if bucket["z"] == zone and bucket["h"] >= first:
            add(bucket["h"], "wet", bucket["wet"] / 60)
    return [{"day": day, "hours": cells[day]} for day in reversed(days)]


def analyse(history, observations, episodes, zone, options, *, period, back, now, timezone):
    if period not in PERIODS or type(back) is not int or not 0 <= back <= RETENTION_DAYS:
        raise ValueError("invalid_period")
    length = PERIODS[period]
    today = datetime.fromtimestamp(now, ZoneInfo(timezone)).date()

    def bounds(steps):
        last = today - timedelta(days=steps * length)
        start = local_day_bounds((last - timedelta(days=length - 1)).isoformat(), timezone)[0].timestamp()
        return start, min(now, local_day_bounds(last.isoformat(), timezone)[1].timestamp()), last

    start, end, last = bounds(back)
    summary, runs = summarize(history, episodes, zone, options, start, end)
    # Compare the same elapsed part of the previous period, not a full day against half a day.
    before, _, _ = bounds(back + 1)
    previous, _ = summarize(history, episodes, zone, options, before, before + (end - start))

    fine: dict[int, list[float]] = {}
    if length <= 2:
        for row in observations:
            value = finite(row.get("humidity"), 0, 100)
            if row.get("zone") == zone and start <= row["at"] <= end and value is not None:
                fine.setdefault(int(row["at"] // 300) * 300, []).append(value)
    points = [{"at": at + 150, "value": sum(v) / len(v), "low": min(v), "high": max(v), "span": 300} for at, v in fine.items()]
    edge = min(fine, default=end)
    for b in history.humidity.values():
        if b["z"] == zone and start <= b["h"] < end and b["s"] and (not fine or b["h"] + HOUR <= edge):
            points.append({"at": b["h"] + HOUR / 2, "value": b["sum"] / b["s"], "low": b["lo"], "high": b["hi"], "span": HOUR})
    points.sort(key=lambda p: p["at"])

    per_day = length > 2
    energy: dict[float, dict] = {}
    for b in history.energy.values():
        if not start <= b["h"] < end:
            continue
        at = b["h"]
        if per_day:
            day = datetime.fromtimestamp(at, ZoneInfo(timezone)).date().isoformat()
            at = local_day_bounds(day, timezone)[0].timestamp()
        bar = energy.setdefault(at, {"at": at, "kwh": 0})
        bar["kwh"] += b["kwh"]

    days = [(last - timedelta(days=i)).isoformat() for i in reversed(range(max(7, length)))]
    oldest = min(
        [r["s"] for r in history.runs if r["z"] == zone] + [b["h"] for b in history.humidity.values() if b["z"] == zone], default=None
    )
    return {
        "zone": zone,
        "period": period,
        "back": back,
        "start": start,
        "end": end,
        "now": now,
        "oldest": oldest,
        "has_older": oldest is not None and oldest < start,
        "summary": summary,
        "previous": previous if previous["coverage"] >= 0.5 else None,
        "humidity": points,
        "runs": {kind: [{"v": r["v"], "s": r["s"], "e": r["e"]} for r in rows] for kind, rows in runs.items()},
        "energy": sorted(energy.values(), key=lambda e: e["at"]),
        "energy_unit": "day" if per_day else "hour",
        "rhythm": rhythm(history, zone, options, days, timezone, now),
    }
