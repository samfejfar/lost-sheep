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
    ["seven-of-acts-6", "pauline-letters", "messiah-movements", "beatitudes", "pilgrims-progress", "systematic-theology", "sons-of-david"],
    ["plagues-of-egypt", "seas-and-pools", "miracles-of-jesus", "women-of-genesis", "names-of-god", "feasts-of-israel", "early-heresies"],
    ["armor-of-god", "genealogy-women", "spiritual-gifts", "bonhoeffer-books", "dreamers", "wisdom-books", "nt-not-paul"],
    ["hall-of-faith", "tulip", "ot-history-books", "places-paul-went", "great-awakening", "twelve-spies", "parables-of-jesus"],
    ["tabernacle", "psalm-writers", "signs-in-john", "giants", "sayings-from-cross", "luther-hymns", "end-times-views"],
    ["church-fathers", "towns-jesus-visited", "minor-prophets", "missionaries", "covenants", "judges-of-israel", "creeds-confessions"],
    ["rivers", "kings-israel-judah", "ot-prophets", "five-solas", "seven-churches", "short-books", "instruments"],
    ["sons-of-jacob", "i-am-statements", "ten-commandments", "mountains", "christmas-story", "cities-of-refuge", "narnia-books"],
    ["foreign-kings", "cs-lewis-books", "bible-translations", "bible-books", "fruit-of-the-spirit", "raised-from-dead", "restoration-movement"],
    ["systematic-theology", "foster-disciplines", "protestant-reformers", "adam-to-noah", "pilgrims-progress", "ot-women", "pauline-letters"],
    ["beatitudes", "messiah-movements", "seas-and-pools", "names-of-god", "nt-women", "twelve-apostles", "early-heresies"],
    ["feasts-of-israel", "high-priests", "miracles-of-jesus", "armor-of-god", "plagues-of-egypt", "spiritual-gifts", "jobs-friends"],
    ["places-paul-went", "bonhoeffer-books", "paul-companions", "seven-of-acts-6", "parables-of-jesus", "wisdom-books", "nt-not-paul"],
    ["tabernacle", "tulip", "women-of-genesis", "great-awakening", "luther-hymns", "sons-of-david", "ot-history-books"],
    ["dreamers", "signs-in-john", "end-times-views", "genealogy-women", "creeds-confessions", "psalm-writers", "sayings-from-cross"],
    ["twelve-spies", "church-fathers", "covenants", "towns-jesus-visited", "hall-of-faith", "minor-prophets", "missionaries"],
    ["judges-of-israel", "rivers", "seven-churches", "instruments", "five-solas", "short-books", "giants"],
    ["narnia-books", "ot-prophets", "ten-commandments", "i-am-statements", "mountains", "kings-israel-judah", "cities-of-refuge"],
    ["bible-translations", "sons-of-jacob", "christmas-story", "bible-books", "fruit-of-the-spirit", "restoration-movement", "cs-lewis-books"],
    ["pauline-letters", "raised-from-dead", "protestant-reformers", "foreign-kings", "pilgrims-progress", "foster-disciplines", "systematic-theology"],
    ["early-heresies", "seas-and-pools", "names-of-god", "ot-women", "messiah-movements", "adam-to-noah", "beatitudes"],
    ["miracles-of-jesus", "armor-of-god", "spiritual-gifts", "plagues-of-egypt", "twelve-apostles", "feasts-of-israel", "nt-women"],
    ["bonhoeffer-books", "jobs-friends", "parables-of-jesus", "high-priests", "places-paul-went", "nt-not-paul", "wisdom-books"],
    ["tulip", "luther-hymns", "tabernacle", "great-awakening", "seven-of-acts-6", "ot-history-books", "paul-companions"],
    ["psalm-writers", "signs-in-john", "sons-of-david", "women-of-genesis", "creeds-confessions", "sayings-from-cross", "end-times-views"],
    ["missionaries", "church-fathers", "genealogy-women", "minor-prophets", "dreamers", "towns-jesus-visited", "covenants"],
    ["seven-churches", "five-solas", "instruments", "hall-of-faith", "rivers", "twelve-spies", "short-books"],
    ["ten-commandments", "mountains", "narnia-books", "judges-of-israel", "cities-of-refuge", "giants", "i-am-statements"],
    ["cs-lewis-books", "kings-israel-judah", "bible-books", "ot-prophets", "bible-translations", "fruit-of-the-spirit", "restoration-movement"],
    ["foster-disciplines", "pauline-letters", "sons-of-jacob", "systematic-theology", "protestant-reformers", "christmas-story", "pilgrims-progress"],
    ["seas-and-pools", "names-of-god", "beatitudes", "foreign-kings", "early-heresies", "raised-from-dead", "messiah-movements"],
    ["adam-to-noah", "plagues-of-egypt", "armor-of-god", "feasts-of-israel", "ot-women", "miracles-of-jesus", "spiritual-gifts"],
    ["parables-of-jesus", "nt-women", "twelve-apostles", "wisdom-books", "nt-not-paul", "bonhoeffer-books", "places-paul-went"],
    ["high-priests", "tulip", "great-awakening", "ot-history-books", "jobs-friends", "luther-hymns", "tabernacle"],
    ["seven-of-acts-6", "signs-in-john", "end-times-views", "creeds-confessions", "psalm-writers", "paul-companions", "sayings-from-cross"],
    ["sons-of-david", "minor-prophets", "church-fathers", "women-of-genesis", "missionaries", "covenants", "towns-jesus-visited"],
    ["five-solas", "genealogy-women", "seven-churches", "instruments", "short-books", "rivers", "dreamers"],
    ["cities-of-refuge", "ten-commandments", "i-am-statements", "mountains", "hall-of-faith", "twelve-spies", "narnia-books"],
    ["fruit-of-the-spirit", "bible-translations", "bible-books", "cs-lewis-books", "giants", "judges-of-israel", "restoration-movement"],
    ["pauline-letters", "systematic-theology", "protestant-reformers", "foster-disciplines", "kings-israel-judah", "pilgrims-progress", "ot-prophets"],
    ["beatitudes", "seas-and-pools", "sons-of-jacob", "messiah-movements", "early-heresies", "christmas-story", "names-of-god"],
    ["raised-from-dead", "armor-of-god", "feasts-of-israel", "spiritual-gifts", "miracles-of-jesus", "foreign-kings", "plagues-of-egypt"],
    ["wisdom-books", "parables-of-jesus", "places-paul-went", "adam-to-noah", "bonhoeffer-books", "ot-women", "nt-not-paul"],
    ["tabernacle", "nt-women", "luther-hymns", "ot-history-books", "twelve-apostles", "tulip", "great-awakening"],
    ["end-times-views", "jobs-friends", "high-priests", "sayings-from-cross", "signs-in-john", "creeds-confessions", "psalm-writers"],
    ["paul-companions", "missionaries", "seven-of-acts-6", "minor-prophets", "covenants", "towns-jesus-visited", "church-fathers"],
    ["women-of-genesis", "instruments", "seven-churches", "five-solas", "rivers", "short-books", "sons-of-david"],
    ["ten-commandments", "dreamers", "i-am-statements", "narnia-books", "cities-of-refuge", "mountains", "genealogy-women"],
    ["bible-books", "fruit-of-the-spirit", "twelve-spies", "hall-of-faith", "cs-lewis-books", "restoration-movement", "bible-translations"],
    ["systematic-theology", "protestant-reformers", "pauline-letters", "giants", "pilgrims-progress", "judges-of-israel", "foster-disciplines"],
    ["seas-and-pools", "messiah-movements", "ot-prophets", "beatitudes", "kings-israel-judah", "names-of-god", "early-heresies"],
    ["armor-of-god", "plagues-of-egypt", "christmas-story", "feasts-of-israel", "spiritual-gifts", "miracles-of-jesus", "sons-of-jacob"],
    ["places-paul-went", "bonhoeffer-books", "wisdom-books", "raised-from-dead", "foreign-kings", "nt-not-paul", "parables-of-jesus"],
    ["ot-women", "ot-history-books", "tulip", "great-awakening", "luther-hymns", "tabernacle", "adam-to-noah"],
    ["nt-women", "psalm-writers", "signs-in-john", "creeds-confessions", "twelve-apostles", "sayings-from-cross", "end-times-views"],
    ["high-priests", "jobs-friends", "missionaries", "church-fathers", "minor-prophets", "covenants", "towns-jesus-visited"],
    ["instruments", "five-solas", "rivers", "seven-of-acts-6", "short-books", "paul-companions", "seven-churches"],
    ["narnia-books", "women-of-genesis", "i-am-statements", "mountains", "ten-commandments", "cities-of-refuge", "sons-of-david"],
    ["dreamers", "cs-lewis-books", "bible-translations", "restoration-movement", "fruit-of-the-spirit", "genealogy-women", "bible-books"],
    ["hall-of-faith", "twelve-spies", "pilgrims-progress", "systematic-theology", "pauline-letters", "protestant-reformers", "foster-disciplines"],
    ["beatitudes", "early-heresies", "giants", "judges-of-israel", "seas-and-pools", "names-of-god", "messiah-movements"],
    ["spiritual-gifts", "plagues-of-egypt", "armor-of-god", "ot-prophets", "feasts-of-israel", "miracles-of-jesus", "kings-israel-judah"],
    ["nt-not-paul", "christmas-story", "parables-of-jesus", "sons-of-jacob", "wisdom-books", "places-paul-went", "bonhoeffer-books"],
    ["raised-from-dead", "ot-history-books", "foreign-kings", "great-awakening", "tulip", "luther-hymns", "tabernacle"],
    ["adam-to-noah", "creeds-confessions", "ot-women", "signs-in-john", "end-times-views", "sayings-from-cross", "psalm-writers"],
    ["nt-women", "towns-jesus-visited", "twelve-apostles", "church-fathers", "minor-prophets", "missionaries", "covenants"],
    ["high-priests", "short-books", "instruments", "rivers", "seven-churches", "jobs-friends", "five-solas"],
    ["mountains", "narnia-books", "seven-of-acts-6", "paul-companions", "i-am-statements", "cities-of-refuge", "ten-commandments"],
    ["sons-of-david", "restoration-movement", "fruit-of-the-spirit", "bible-books", "cs-lewis-books", "bible-translations", "women-of-genesis"],
    ["systematic-theology", "pilgrims-progress", "foster-disciplines", "genealogy-women", "protestant-reformers", "dreamers", "pauline-letters"],
    ["names-of-god", "seas-and-pools", "early-heresies", "hall-of-faith", "beatitudes", "twelve-spies", "messiah-movements"],
    ["judges-of-israel", "plagues-of-egypt", "armor-of-god", "feasts-of-israel", "giants", "spiritual-gifts", "miracles-of-jesus"],
    ["ot-prophets", "nt-not-paul", "wisdom-books", "bonhoeffer-books", "parables-of-jesus", "kings-israel-judah", "places-paul-went"],
    ["sons-of-jacob", "great-awakening", "tulip", "christmas-story", "luther-hymns", "tabernacle", "ot-history-books"],
    ["sayings-from-cross", "signs-in-john", "raised-from-dead", "psalm-writers", "foreign-kings", "end-times-views", "creeds-confessions"],
    ["adam-to-noah", "missionaries", "ot-women", "covenants", "minor-prophets", "towns-jesus-visited", "church-fathers"],
    ["rivers", "nt-women", "five-solas", "twelve-apostles", "seven-churches", "instruments", "short-books"],
    ["jobs-friends", "ten-commandments", "i-am-statements", "narnia-books", "high-priests", "mountains", "cities-of-refuge"],
    ["restoration-movement", "fruit-of-the-spirit", "seven-of-acts-6", "cs-lewis-books", "bible-translations", "bible-books", "paul-companions"],
    ["pauline-letters", "women-of-genesis", "systematic-theology", "sons-of-david", "foster-disciplines", "protestant-reformers", "pilgrims-progress"],
    ["beatitudes", "dreamers", "names-of-god", "early-heresies", "messiah-movements", "seas-and-pools", "genealogy-women"],
    ["hall-of-faith", "plagues-of-egypt", "spiritual-gifts", "armor-of-god", "feasts-of-israel", "twelve-spies", "miracles-of-jesus"],
    ["judges-of-israel", "wisdom-books", "giants", "parables-of-jesus", "places-paul-went", "nt-not-paul", "bonhoeffer-books"],
    ["ot-history-books", "luther-hymns", "kings-israel-judah", "tabernacle", "tulip", "ot-prophets", "great-awakening"],
    ["christmas-story", "signs-in-john", "creeds-confessions", "psalm-writers", "sons-of-jacob", "end-times-views", "sayings-from-cross"],
    ["missionaries", "raised-from-dead", "church-fathers", "foreign-kings", "towns-jesus-visited", "covenants", "minor-prophets"],
    ["seven-churches", "adam-to-noah", "short-books", "ot-women", "instruments", "rivers", "five-solas"],
    ["twelve-apostles", "mountains", "nt-women", "cities-of-refuge", "ten-commandments", "narnia-books", "i-am-statements"],
    ["fruit-of-the-spirit", "restoration-movement", "bible-translations", "jobs-friends", "bible-books", "cs-lewis-books", "high-priests"],
    ["seven-of-acts-6", "foster-disciplines", "pilgrims-progress", "systematic-theology", "paul-companions", "protestant-reformers", "pauline-letters"],
    ["seas-and-pools", "messiah-movements", "sons-of-david", "names-of-god", "beatitudes", "early-heresies", "women-of-genesis"]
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
//   Day 16: 2026-12-24
//   Day 17: 2026-12-25
//   Day 18: 2026-12-26
//   Day 19: 2026-12-27
//   Day 20: 2026-12-28
//   Day 21: 2026-12-29
//   Day 22: 2026-12-30
//   Day 23: 2026-12-31
//   Day 24: 2027-01-01
//   Day 25: 2027-01-02
//   Day 26: 2027-01-03
//   Day 27: 2027-01-04
//   Day 28: 2027-01-05
//   Day 29: 2027-01-06
//   Day 30: 2027-01-07
//   Day 31: 2027-01-08
//   Day 32: 2027-01-09
//   Day 33: 2027-01-10
//   Day 34: 2027-01-11
//   Day 35: 2027-01-12
//   Day 36: 2027-01-13
//   Day 37: 2027-01-14
//   Day 38: 2027-01-15
//   Day 39: 2027-01-16
//   Day 40: 2027-01-17
//   Day 41: 2027-01-18
//   Day 42: 2027-01-19
//   Day 43: 2027-01-20
//   Day 44: 2027-01-21
//   Day 45: 2027-01-22
//   Day 46: 2027-01-23
//   Day 47: 2027-01-24
//   Day 48: 2027-01-25
//   Day 49: 2027-01-26
//   Day 50: 2027-01-27
//   Day 51: 2027-01-28
//   Day 52: 2027-01-29
//   Day 53: 2027-01-30
//   Day 54: 2027-01-31
//   Day 55: 2027-02-01
//   Day 56: 2027-02-02
//   Day 57: 2027-02-03
//   Day 58: 2027-02-04
//   Day 59: 2027-02-05
//   Day 60: 2027-02-06
//   Day 61: 2027-02-07
//   Day 62: 2027-02-08
//   Day 63: 2027-02-09
//   Day 64: 2027-02-10
//   Day 65: 2027-02-11
//   Day 66: 2027-02-12
//   Day 67: 2027-02-13
//   Day 68: 2027-02-14
//   Day 69: 2027-02-15
//   Day 70: 2027-02-16
//   Day 71: 2027-02-17
//   Day 72: 2027-02-18
//   Day 73: 2027-02-19
//   Day 74: 2027-02-20
//   Day 75: 2027-02-21
//   Day 76: 2027-02-22
//   Day 77: 2027-02-23
//   Day 78: 2027-02-24
//   Day 79: 2027-02-25
//   Day 80: 2027-02-26
//   Day 81: 2027-02-27
//   Day 82: 2027-02-28
//   Day 83: 2027-03-01
//   Day 84: 2027-03-02
//   Day 85: 2027-03-03
//   Day 86: 2027-03-04
//   Day 87: 2027-03-05
//   Day 88: 2027-03-06
//   Day 89: 2027-03-07
//   Day 90: 2027-03-08
//   Day 91: 2027-03-09
