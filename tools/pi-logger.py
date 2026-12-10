#!/usr/bin/env python3
"""Logs the greenhouse sensor API to a CSV on the Raspberry Pi itself, so the
raw record keeps growing when no browser is open (the app's browser logger only
runs while the page is open). Python 3 standard library only.

Usage:  python3 pi-logger.py URL OUT.csv [INTERVAL_SECONDS=60]
e.g.    python3 pi-logger.py http://localhost:5000/api/custom.json /home/pi/greenhouse-log.csv 60
Run at boot with cron:  @reboot python3 /home/pi/Master/tools/pi-logger.py http://localhost:5000/api/custom.json /home/pi/greenhouse-log.csv 60

Each record of the response (a list, the first list found inside an object, or
the object itself) becomes one row; nested fields become dotted columns
("sensor.temp"), the same paths Settings -> Fields in the app understands.
A `logged_at` column (local time) is added. A reading identical to the last one
written is skipped. The CSV opens directly in the app (Settings -> My file) and
in tools/run-dss.mjs (use HOURLY=1 for per-minute logs).
"""
import csv, json, os, sys, time, urllib.request
from datetime import datetime


def records(j):
    if isinstance(j, list):
        return j
    if isinstance(j, dict):
        queue = [j]
        while queue:
            for v in queue.pop(0).values():
                if isinstance(v, list) and v and isinstance(v[0], dict):
                    return v
                if isinstance(v, dict):
                    queue.append(v)
        return [j]
    return []


def flat(d, prefix=""):
    out = {}
    for k, v in d.items():
        if isinstance(v, dict):
            out.update(flat(v, f"{prefix}{k}."))
        else:
            out[f"{prefix}{k}"] = v
    return out


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    url, path = sys.argv[1], sys.argv[2]
    interval = float(sys.argv[3]) if len(sys.argv) > 3 else 60
    header = None
    if os.path.exists(path) and os.path.getsize(path) > 0:
        with open(path, newline="", encoding="utf-8") as f:
            header = next(csv.reader(f), None)
    last = None
    while True:
        try:
            with urllib.request.urlopen(url, timeout=10) as r:
                rows = [flat(x) for x in records(json.load(r)) if isinstance(x, dict)]
            stamp = datetime.now().isoformat(timespec="seconds")
            key = json.dumps(rows, sort_keys=True, default=str)
            if rows and key != last:
                if header is None:
                    header = ["logged_at"] + sorted({k for x in rows for k in x})
                with open(path, "a", newline="", encoding="utf-8") as f:
                    w = csv.DictWriter(f, fieldnames=header, extrasaction="ignore")
                    if f.tell() == 0:
                        w.writeheader()
                    for x in rows:
                        w.writerow({"logged_at": stamp, **x})
                last = key
        except Exception as e:  # keep logging through network or sensor hiccups
            print(f"{datetime.now().isoformat(timespec='seconds')} {e}", file=sys.stderr, flush=True)
        time.sleep(interval)


if __name__ == "__main__":
    main()
