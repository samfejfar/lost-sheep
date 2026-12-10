"""
The Lost Sheep - Prompt Checker
================================
Run this after every change to prompts.js:

    python check_prompts.py
    python check_prompts.py --details     (lists every close pair)

What it does:
  1. Reads prompts.js (the same file the game uses).
  2. Checks every prompt for mistakes that would break the game
     or confuse players.
  3. Checks schedule.js (the Daily Walk schedule), if it exists.
  4. Checks each prompt's Learn section (the short explainer).
  5. Checks packs.js (the theme packs), if it exists.
  6. Writes answer_key.txt, a readable list of every prompt and
     answer by tier, so you can review tiers in Notepad.

It uses the SAME matching rules as the game (index.html). If you
ever change the matching rules in the game, change them here too.
(The game also has a "real-name guard": a name that exists anywhere
in the game is never typo-corrected into a different answer.)

Problems are labeled:
  ERROR   - must fix (the game may score something wrong)
  WARNING - should look at (probably fine, but double-check)
  NOTE    - just so you know
"""

import json
import re
import sys
import unicodedata
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROMPTS_FILE = HERE / "prompts.js"
ANSWER_KEY_FILE = HERE / "answer_key.txt"
SCHEDULE_FILE = HERE / "schedule.js"
PACKS_FILE = HERE / "packs.js"
ROUND_SIZE = 7
MIN_DAYS_AHEAD = 7

TIER_ORDER = ["flock", "fold", "field", "hills", "wilderness", "one"]
TIER_LABELS = {
    "flock": "The Flock (5)",
    "fold": "The Fold (15)",
    "field": "The Field (30)",
    "hills": "The Hills (50)",
    "wilderness": "The Wilderness (75)",
    "one": "The One (100)",
}

# ---------------------------------------------------------------
# Matching rules - copied from index.html
# ---------------------------------------------------------------
NUMBER_WORDS = {
    "first": "1", "1st": "1", "i": "1",
    "second": "2", "2nd": "2", "ii": "2",
    "third": "3", "3rd": "3", "iii": "3",
}
LEADING_FILLERS = re.compile(
    r"^(the gospel according to|the book of|book of|the gospel of|gospel of|"
    r"the parable of|parable of|saint|st|king|queen|prophet|prophetess|mount|mt|river|brook|the|a|an)\s+(?=\S)"
)
TRAILING_FILLERS = re.compile(r"\s+(river|brook|mountain)$")


def normalize(text):
    s = str(text).lower()
    s = unicodedata.normalize("NFD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))  # strip accents
    s = s.replace("’", "").replace("'", "")
    s = s.replace("&", " and ")
    s = re.sub(r"[^a-z0-9 ]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    while True:
        before = s
        s = LEADING_FILLERS.sub("", s, count=1)
        s = TRAILING_FILLERS.sub("", s, count=1)
        if s == before:
            break
    parts = s.split(" ")
    if len(parts) > 1 and parts[0] in NUMBER_WORDS:
        parts[0] = NUMBER_WORDS[parts[0]]
    return " ".join(parts)


def allowed_typos(length):
    if length < 4:
        return 0
    if length < 7:
        return 1
    if length < 11:
        return 2
    return 3


def compact(key):
    """Looser form used for typo matching: no spaces, no final 's'."""
    key = key.replace(" ", "")
    return key[:-1] if key.endswith("s") else key


def edit_distance(a, b):
    if a == b:
        return 0
    prev = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        cur = [i] + [0] * len(b)
        for j in range(1, len(b) + 1):
            cur[j] = min(prev[j] + 1, cur[j - 1] + 1,
                         prev[j - 1] + (a[i - 1] != b[j - 1]))
        prev = cur
    return prev[len(b)]


def could_typo_match(a, b):
    """True if a typo of one could be accepted as the other."""
    a, b = compact(a), compact(b)
    if a == b:
        return True
    limit = min(allowed_typos(len(a)), allowed_typos(len(b)))
    if limit == 0 or abs(len(a) - len(b)) > limit:
        return False
    return edit_distance(a, b) <= limit


# ---------------------------------------------------------------
# Reading prompts.js
# ---------------------------------------------------------------
def load_prompts():
    if not PROMPTS_FILE.exists():
        print(f"ERROR: Can't find {PROMPTS_FILE.name}. Put this script in the same folder as prompts.js.")
        sys.exit(1)
    text = PROMPTS_FILE.read_text(encoding="utf-8")
    start = text.find("const PROMPTS = [")
    end = text.rfind("];")
    if start == -1 or end == -1:
        print("ERROR: Couldn't find 'const PROMPTS = [' ... '];' in prompts.js.")
        sys.exit(1)
    body = text[start + len("const PROMPTS = "): end + 1]
    try:
        return json.loads(body)
    except json.JSONDecodeError as e:
        # Show the line where the problem is, counted from the top of prompts.js
        line_in_file = text[:start].count("\n") + body[:e.pos].count("\n") + 1
        print(f"ERROR: prompts.js has a formatting mistake near line {line_in_file}: {e.msg}")
        print("Common causes: a missing comma, an extra comma before ] or }, or a missing quote.")
        sys.exit(1)


# ---------------------------------------------------------------
# Checks
# ---------------------------------------------------------------
def check(prompts):
    errors, warnings, notes = [], [], []
    close_pairs = []
    missing_learn = []
    seen_ids = set()
    seen_texts = set()

    for n, p in enumerate(prompts, start=1):
        pid = p.get("id", f"(prompt #{n})")
        where = f"[{pid}]"

        # Required fields
        for field in ("id", "category", "text", "answers"):
            if field not in p:
                errors.append(f"{where} is missing \"{field}\".")
        if "answers" not in p:
            continue

        if pid in seen_ids:
            errors.append(f"{where} uses the same id as another prompt.")
        seen_ids.add(pid)
        if p.get("text") in seen_texts:
            warnings.append(f"{where} has the same question text as another prompt.")
        seen_texts.add(p.get("text"))

        # Collect every key: (normalized key, owner label, kind)
        keys = []
        names_seen = set()
        for a in p["answers"]:
            if a.get("tier") not in TIER_ORDER:
                errors.append(f"{where} \"{a.get('name')}\" has an unknown tier \"{a.get('tier')}\".")
            if not isinstance(a.get("aliases"), list):
                errors.append(f"{where} \"{a.get('name')}\" needs an \"aliases\" list (use [] if none).")
                continue
            if a["name"] in names_seen:
                errors.append(f"{where} \"{a['name']}\" is listed twice.")
            names_seen.add(a["name"])
            for k in [a["name"]] + a["aliases"]:
                nk = normalize(k)
                if not nk:
                    errors.append(f"{where} \"{k}\" turns into nothing after matching rules.")
                    continue
                keys.append((nk, a["name"], "answer", k))

        for r in p.get("reject", []):
            if "reason" not in r:
                warnings.append(f"{where} reject \"{r.get('name')}\" has no reason.")
            for k in [r["name"]] + r.get("aliases", []):
                keys.append((normalize(k), "REJECT: " + r["name"], "reject", k))

        # Exact collisions between different owners
        owner_of = {}
        for nk, owner, kind, raw in keys:
            if nk in owner_of and owner_of[nk] != owner:
                other = owner_of[nk]
                if kind == "reject" or other.startswith("REJECT"):
                    errors.append(f"{where} \"{raw}\" is both a valid answer and a reject "
                                  f"({other} / {owner}).")
                else:
                    errors.append(f"{where} \"{raw}\" points to two different answers "
                                  f"({other} and {owner}). The game will pick only the first.")
            else:
                owner_of.setdefault(nk, owner)

        # Near collisions: a typo could land between two different answers
        unique = sorted({(nk, owner) for nk, owner, _, _ in keys})
        for i in range(len(unique)):
            for j in range(i + 1, len(unique)):
                (k1, o1), (k2, o2) = unique[i], unique[j]
                if o1 == o2 or k1 == k2:
                    continue
                if compact(k1) == compact(k2):
                    notes.append(f"{where} \"{k1}\" and \"{k2}\" look alike once spaces and a final 's' "
                                 f"are ignored ({o1} / {o2}). Both still work when typed exactly.")
                elif could_typo_match(k1, k2):
                    close_pairs.append(f"{where} \"{k1}\" and \"{k2}\" ({o1} / {o2})")

        # Learn section (optional, but every prompt should have one)
        learn = p.get("learn")
        if learn is None:
            missing_learn.append(pid)
        elif not isinstance(learn, dict) or not str(learn.get("text", "")).strip():
            errors.append(f"{where} \"learn\" needs a \"text\" field with the explainer.")
        elif not isinstance(learn.get("refs", []), list):
            errors.append(f"{where} \"learn\" refs must be a list, like [\"John 3:16\"].")

        # Shape of the prompt
        tiers_used = {a["tier"] for a in p["answers"] if a.get("tier") in TIER_ORDER}
        if len(p["answers"]) < 5:
            notes.append(f"{where} has only {len(p['answers'])} answers.")
        if "one" not in tiers_used and len(p["answers"]) >= 15:
            notes.append(f"{where} has {len(p['answers'])} answers but none in The One.")

    if missing_learn:
        notes.append(f"{len(missing_learn)} prompts don't have a Learn section yet: " + ", ".join(missing_learn[:5])
                     + (" ..." if len(missing_learn) > 5 else ""))
    return errors, warnings, notes, close_pairs


def check_schedule(prompts):
    errors, warnings, notes = [], [], []
    if not SCHEDULE_FILE.exists():
        warnings.append("No schedule.js yet. Run: python schedule_prompts.py")
        return errors, warnings, notes
    text = SCHEDULE_FILE.read_text(encoding="utf-8")
    marker = "const SCHEDULE = "
    start, end = text.find(marker), text.rfind(";")
    try:
        schedule = json.loads(text[start + len(marker): end])
        start_date = date.fromisoformat(schedule["start"])
        days = schedule["days"]
    except (ValueError, KeyError) as e:
        errors.append(f"schedule.js couldn't be read ({e}). Don't edit it by hand; restore it and rerun schedule_prompts.py.")
        return errors, warnings, notes

    known = {p["id"] for p in prompts}
    pack_only = {p["id"] for p in prompts if p.get("packOnly")}
    for i, day in enumerate(days, start=1):
        d = (start_date + timedelta(days=i - 1)).isoformat()
        for pid in day:
            if pid not in known:
                errors.append(f"[schedule] Day {i} ({d}) uses \"{pid}\", which isn't in prompts.js. "
                              "Did you rename or delete a prompt? Put it back, or that day breaks.")
        for pid in day:
            if pid in pack_only:
                errors.append(f"[schedule] Day {i} ({d}) uses \"{pid}\", which is pack-only. "
                              "Pack-only prompts shouldn't be in the Daily Walk.")
        if len(set(day)) != len(day):
            errors.append(f"[schedule] Day {i} ({d}) uses the same prompt twice.")
        if len(day) != 7:
            warnings.append(f"[schedule] Day {i} ({d}) has {len(day)} prompts instead of 7.")

    last_date = start_date + timedelta(days=len(days) - 1)
    ahead = (last_date - date.today()).days
    if ahead < 0:
        warnings.append(f"[schedule] The schedule ended on {last_date.isoformat()}. Daily Walks are using "
                        "a backup random pick. Run: python schedule_prompts.py")
    elif ahead < MIN_DAYS_AHEAD:
        warnings.append(f"[schedule] Only {ahead} days left in the schedule. Run: python schedule_prompts.py")
    else:
        notes.append(f"[schedule] Daily Walks are locked in through {last_date.isoformat()} ({ahead} days from today).")

    used = {pid for day in days for pid in day}
    unused = known - used - pack_only
    if unused:
        notes.append(f"[schedule] {len(unused)} prompts aren't scheduled yet. "
                     "They'll be used first the next time you run schedule_prompts.py.")
    return errors, warnings, notes


def check_packs(prompts):
    errors, warnings, notes = [], [], []
    pack_only = {p["id"] for p in prompts if p.get("packOnly")}
    if not PACKS_FILE.exists():
        if pack_only:
            warnings.append("Some prompts are pack-only, but there's no packs.js file.")
        return errors, warnings, notes
    text = PACKS_FILE.read_text(encoding="utf-8")
    marker = "const PACKS = "
    start, end = text.find(marker), text.rfind(";")
    try:
        packs = json.loads(text[start + len(marker): end])
    except ValueError as e:
        errors.append(f"packs.js has a formatting mistake ({e}). Check for a missing comma or quote.")
        return errors, warnings, notes
    known = {p["id"] for p in prompts}
    seen_packs, in_a_pack = set(), set()
    for pack in packs:
        pid = pack.get("id", "(no id)")
        where = f"[pack {pid}]"
        for field in ("id", "title", "prompts"):
            if field not in pack:
                errors.append(f"{where} is missing \"{field}\".")
        if pid in seen_packs:
            errors.append(f"{where} uses the same id as another pack.")
        seen_packs.add(pid)
        ids = pack.get("prompts", [])
        if len(set(ids)) != len(ids):
            errors.append(f"{where} lists the same prompt twice.")
        for qid in ids:
            if qid not in known:
                errors.append(f"{where} uses \"{qid}\", which isn't in prompts.js.")
            in_a_pack.add(qid)
        valid = [q for q in set(ids) if q in known]
        if len(valid) < ROUND_SIZE:
            errors.append(f"{where} has only {len(valid)} prompts. A pack needs at least {ROUND_SIZE} to fill a round.")
        elif len(valid) < 12:
            notes.append(f"{where} has {len(valid)} prompts. 12 or more keeps replays from feeling repetitive.")
    for qid in sorted(pack_only - in_a_pack):
        warnings.append(f"\"{qid}\" is pack-only but isn't in any pack, so players will never see it.")
    notes.append(f"{len(packs)} theme packs, {len(pack_only)} pack-only prompts.")
    return errors, warnings, notes


def write_answer_key(prompts):
    lines = ["THE LOST SHEEP - ANSWER KEY", f"{len(prompts)} prompts", "=" * 60, ""]
    for n, p in enumerate(prompts, start=1):
        tag = "  (PACK ONLY)" if p.get("packOnly") else ""
        lines.append(f"{n}. {p['text']}   [{p['category']}]  id: {p['id']}{tag}")
        for tier in TIER_ORDER:
            answers = [a for a in p["answers"] if a["tier"] == tier]
            if not answers:
                continue
            lines.append(f"   {TIER_LABELS[tier]}")
            for a in answers:
                alias = f"   (also: {', '.join(a['aliases'])})" if a["aliases"] else ""
                lines.append(f"      - {a['name']}{alias}")
        learn = p.get("learn")
        if isinstance(learn, dict) and learn.get("text"):
            lines.append(f"   Learn: {learn['text']}")
            if learn.get("refs"):
                lines.append(f"   Read: {' / '.join(learn['refs'])}")
        rejects = p.get("reject", [])
        if rejects:
            lines.append("   Rejected")
            for r in rejects:
                lines.append(f"      x {r['name']}: {r.get('reason', '')}")
        lines.append("")
    ANSWER_KEY_FILE.write_text("\n".join(lines), encoding="utf-8")


def main():
    prompts = load_prompts()
    total_answers = sum(len(p.get("answers", [])) for p in prompts)
    print(f"Loaded {len(prompts)} prompts with {total_answers} answers.\n")

    errors, warnings, notes, close_pairs = check(prompts)
    s_errors, s_warnings, s_notes = check_schedule(prompts)
    errors += s_errors
    warnings += s_warnings
    notes += s_notes
    k_errors, k_warnings, k_notes = check_packs(prompts)
    errors += k_errors
    warnings += k_warnings
    notes += k_notes
    show_details = "--details" in sys.argv
    if close_pairs:
        if show_details:
            for pair in close_pairs:
                notes.append("One typo apart: " + pair)
        else:
            notes.append(f"{len(close_pairs)} pairs of answers are one typo apart (like Zillah and Zilpah). "
                         "A typo between them asks the player to be more specific. "
                         "Run with --details to list them.")
    for label, items in (("ERROR", errors), ("WARNING", warnings), ("NOTE", notes)):
        for item in items:
            print(f"{label:8}{item}")
    if errors or warnings or notes:
        print()

    write_answer_key(prompts)
    print(f"Summary: {len(errors)} errors, {len(warnings)} warnings, {len(notes)} notes.")
    print(f"Answer key written to {ANSWER_KEY_FILE.name}")
    if errors:
        print("Fix the errors before publishing.")
        sys.exit(1)
    print("All good. Safe to publish.")


if __name__ == "__main__":
    main()
