"""
The Lost Sheep - Daily Walk Scheduler
=====================================
Adds future days to schedule.js. Each day gets 7 prompts.

    python schedule_prompts.py              (fill the schedule to 14 days past today)
    python schedule_prompts.py --ahead 90   (fill it to 90 days past today)

Rules it follows:
  - It NEVER changes days that are already in the schedule. It only adds
    new days at the end, so a day's prompts are the same for everyone,
    forever.
  - It picks the prompts that have gone the longest without being used
    (prompts that were never used come first). New prompts you add show
    up in the next days it adds.
  - At most 2 prompts from the same category on one day, when possible.
  - Prompts marked "packOnly" are skipped. They only appear in theme packs.
  - The result is the same every time you run it with the same files.

Run check_prompts.py afterward to make sure everything is valid.
"""

import argparse
import hashlib
import json
import sys
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROMPTS_FILE = HERE / "prompts.js"
SCHEDULE_FILE = HERE / "schedule.js"
PER_DAY = 7
MAX_PER_CATEGORY = 2

HEADER = """// =============================================================
// The Lost Sheep - Daily Walk Schedule
// -------------------------------------------------------------
// Which 7 prompts appear on each day's Daily Walk.
// Day 1 is the "start" date. Day 2 is the next day, and so on.
//
// Don't edit this by hand. Run:  python schedule_prompts.py
// It only ever ADDS days at the end, so past days never change.
// =============================================================

"""


def read_js_value(path, name):
    """Read the JSON value assigned in 'const NAME = ...;' from a .js file."""
    text = path.read_text(encoding="utf-8")
    marker = f"const {name} = "
    start = text.find(marker)
    end = text.rfind(";")
    if start == -1 or end == -1:
        print(f"ERROR: Couldn't find '{marker}' in {path.name}.")
        sys.exit(1)
    return json.loads(text[start + len(marker): end])


def stable_tiebreak(prompt_id, day_number):
    """A fixed 'random' number so ties are broken the same way every run."""
    digest = hashlib.sha256(f"{prompt_id}:{day_number}".encode()).hexdigest()
    return int(digest[:8], 16)


def pick_day(prompts, last_used, day_number):
    """Choose 7 prompts for one day."""
    def sort_key(p):
        # Never used = -1 so it comes first; otherwise oldest use first
        return (last_used.get(p["id"], -1), stable_tiebreak(p["id"], day_number))

    ordered = sorted(prompts, key=sort_key)
    chosen, per_category = [], {}
    for p in ordered:  # first pass: respect the category limit
        if len(chosen) == PER_DAY:
            break
        if per_category.get(p["category"], 0) < MAX_PER_CATEGORY:
            chosen.append(p)
            per_category[p["category"]] = per_category.get(p["category"], 0) + 1
    for p in ordered:  # second pass: fill any gaps if categories ran out
        if len(chosen) == PER_DAY:
            break
        if p not in chosen:
            chosen.append(p)
    # Shuffle the order within the day so it isn't always oldest-first
    chosen.sort(key=lambda p: stable_tiebreak(p["id"], day_number + 100000))
    return [p["id"] for p in chosen]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--ahead", type=int, default=14,
                        help="how many days past today the schedule should reach (default 14)")
    args = parser.parse_args()

    prompts = read_js_value(PROMPTS_FILE, "PROMPTS")
    # Pack-only prompts belong to theme packs and never appear in the Daily Walk
    prompts = [p for p in prompts if not p.get("packOnly")]
    if len(prompts) < PER_DAY:
        print(f"ERROR: Need at least {PER_DAY} prompts to make a schedule.")
        sys.exit(1)

    today = date.today()
    if SCHEDULE_FILE.exists():
        schedule = read_js_value(SCHEDULE_FILE, "SCHEDULE")
    else:
        schedule = {"start": today.isoformat(), "days": []}
        print(f"No schedule.js yet. Starting a new schedule on {today.isoformat()}.")

    start = date.fromisoformat(schedule["start"])
    days = schedule["days"]

    # When was each prompt last used?
    last_used = {}
    for i, day in enumerate(days, start=1):
        for pid in day:
            last_used[pid] = i

    target_last_day = (today - start).days + 1 + args.ahead
    added = 0
    while len(days) < target_last_day:
        day_number = len(days) + 1
        ids = pick_day(prompts, last_used, day_number)
        days.append(ids)
        for pid in ids:
            last_used[pid] = day_number
        added += 1

    # Write the file: one day per line so it's easy to read
    lines = ["const SCHEDULE = {", f'  "start": {json.dumps(schedule["start"])},', '  "days": [']
    for i, day in enumerate(days):
        comma = "," if i < len(days) - 1 else ""
        d = start + timedelta(days=i)
        lines.append(f"    {json.dumps(day)}{comma}")
    lines.append("  ]")
    lines.append("};")
    # Add a date comment table at the bottom for humans
    lines.append("")
    lines.append("// Day-by-day dates:")
    for i in range(len(days)):
        d = start + timedelta(days=i)
        lines.append(f"//   Day {i + 1}: {d.isoformat()}")
    SCHEDULE_FILE.write_text(HEADER + "\n".join(lines) + "\n", encoding="utf-8")

    last_date = start + timedelta(days=len(days) - 1)
    print(f"Added {added} new days. The schedule now has {len(days)} days.")
    print(f"Daily Walks are locked in through {last_date.isoformat()} "
          f"({(last_date - today).days} days from today).")
    never = [p["id"] for p in prompts if p["id"] not in last_used]
    if never:
        print(f"{len(never)} prompts aren't scheduled yet. They'll be used first when days are added.")


if __name__ == "__main__":
    main()
