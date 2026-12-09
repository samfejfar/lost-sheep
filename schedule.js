// =============================================================
// The Lost Sheep - Daily Walk Schedule
// -------------------------------------------------------------
// Which 7 prompts appear on each day's Daily Walk.
// Day 1 is the "start" date. Day 2 is the next day, and so on.
//
// Don't edit this by hand. Run:  python schedule_prompts.py
// It only ever ADDS days at the end, so past days never change.
// =============================================================

const SCHEDULE = {
  "start": "2026-12-09",
  "days": [
    ["pauline-letters", "cs-lewis-books", "mountains", "miracles-of-jesus", "systematic-theology", "kings-israel-judah", "sons-of-david"],
    ["instruments", "plagues-of-egypt", "rivers", "tulip", "women-of-genesis", "places-paul-went", "parables-of-jesus"],
    ["minor-prophets", "genealogy-women", "seven-churches", "protestant-reformers", "spiritual-gifts", "narnia-books", "twelve-apostles"],
    ["short-books", "ot-prophets", "foster-disciplines", "bible-books", "sons-of-jacob", "i-am-statements", "five-solas"],
    ["fruit-of-the-spirit", "pauline-letters", "cs-lewis-books", "raised-from-dead", "judges-of-israel", "systematic-theology", "restoration-movement"],
    ["rivers", "parables-of-jesus", "sons-of-david", "kings-israel-judah", "mountains", "tulip", "miracles-of-jesus"],
    ["genealogy-women", "women-of-genesis", "seven-churches", "places-paul-went", "instruments", "spiritual-gifts", "plagues-of-egypt"],
    ["sons-of-jacob", "i-am-statements", "minor-prophets", "protestant-reformers", "five-solas", "narnia-books", "twelve-apostles"],
    ["ot-prophets", "cs-lewis-books", "foster-disciplines", "short-books", "bible-books", "raised-from-dead", "restoration-movement"],
    ["parables-of-jesus", "systematic-theology", "judges-of-israel", "tulip", "rivers", "pauline-letters", "fruit-of-the-spirit"],
    ["miracles-of-jesus", "mountains", "plagues-of-egypt", "seven-churches", "spiritual-gifts", "kings-israel-judah", "sons-of-david"],
    ["narnia-books", "five-solas", "women-of-genesis", "instruments", "places-paul-went", "genealogy-women", "minor-prophets"],
    ["bible-books", "sons-of-jacob", "restoration-movement", "i-am-statements", "protestant-reformers", "foster-disciplines", "twelve-apostles"],
    ["ot-prophets", "systematic-theology", "cs-lewis-books", "short-books", "raised-from-dead", "rivers", "fruit-of-the-spirit"],
    ["plagues-of-egypt", "sons-of-david", "seven-churches", "parables-of-jesus", "pauline-letters", "judges-of-israel", "tulip"]
  ]
};

// Day-by-day dates:
//   Day 1: 2026-12-09
//   Day 2: 2026-12-10
//   Day 3: 2026-12-11
//   Day 4: 2026-12-12
//   Day 5: 2026-12-13
//   Day 6: 2026-12-14
//   Day 7: 2026-12-15
//   Day 8: 2026-12-16
//   Day 9: 2026-12-17
//   Day 10: 2026-12-18
//   Day 11: 2026-12-19
//   Day 12: 2026-12-20
//   Day 13: 2026-12-21
//   Day 14: 2026-12-22
//   Day 15: 2026-12-23
