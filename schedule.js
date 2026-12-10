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
    ["passion-week-places", "armor-of-god", "genealogy-women", "spiritual-gifts", "bonhoeffer-books", "wisdom-books", "nt-not-paul"],
    ["hall-of-faith", "bible-trees", "tulip", "places-paul-went", "narnia-characters", "parables-of-jesus", "lost-books"],
    ["tabernacle", "davids-wives", "signs-in-john", "giants", "inklings", "augustine-works", "end-times-views"],
    ["abraham-places", "screwtape-characters", "church-fathers", "minor-prophets", "missionaries", "judges-of-israel", "dreamers"],
    ["kings-israel-judah", "revelation-animals", "bible-weapons", "acts-healings", "five-solas", "luther-hymns", "philistine-cities"],
    ["sons-of-jacob", "ten-commandments", "ot-history-books", "nt-marys", "apocrypha", "creeds-confessions", "rivers"],
    ["church-year", "edwards-works", "twelve-spies", "protestant-traditions", "psalm-terms", "bible-books", "tribes-with-land"],
    ["cs-lewis-books", "wilderness-camps", "adam-to-noah", "new-jerusalem-stones", "seven-churches", "early-martyrs", "foreign-kings"],
    ["christmas-story", "bible-translations", "restoration-movement", "ot-prophets", "cities-of-the-plain", "covenants", "i-am-statements"],
    ["narnia-books", "instruments", "great-awakening", "offerings", "twelve-apostles", "mountains", "jobs-friends"],
    ["fruit-of-the-spirit", "nt-johns", "paul-companions", "psalm-writers", "protestant-reformers", "foster-disciplines", "sayings-from-cross"],
    ["cities-of-refuge", "systematic-theology", "beatitudes", "towns-jesus-visited", "nt-women", "short-books", "davids-mighty-men"],
    ["pilgrims-progress", "ot-women", "plagues-of-egypt", "high-priests", "names-of-god", "pauline-letters", "messiah-movements"],
    ["bonhoeffer-books", "seas-and-pools", "noahs-grandsons", "raised-from-dead", "early-heresies", "feasts-of-israel", "miracles-of-jesus"],
    ["sons-of-david", "armor-of-god", "spiritual-gifts", "wisdom-books", "seven-of-acts-6", "passion-week-places", "nt-not-paul"],
    ["women-of-genesis", "bible-trees", "parables-of-jesus", "tulip", "lost-books", "genealogy-women", "narnia-characters"],
    ["giants", "hall-of-faith", "places-paul-went", "signs-in-john", "inklings", "tabernacle", "augustine-works"],
    ["church-fathers", "screwtape-characters", "davids-wives", "end-times-views", "abraham-places", "missionaries", "judges-of-israel"],
    ["philistine-cities", "minor-prophets", "revelation-animals", "luther-hymns", "kings-israel-judah", "five-solas", "dreamers"],
    ["bible-weapons", "rivers", "acts-healings", "creeds-confessions", "ten-commandments", "sons-of-jacob", "apocrypha"],
    ["nt-marys", "bible-books", "psalm-terms", "protestant-traditions", "tribes-with-land", "edwards-works", "ot-history-books"],
    ["wilderness-camps", "twelve-spies", "new-jerusalem-stones", "church-year", "cs-lewis-books", "foreign-kings", "seven-churches"],
    ["adam-to-noah", "restoration-movement", "early-martyrs", "i-am-statements", "christmas-story", "cities-of-the-plain", "covenants"],
    ["jobs-friends", "narnia-books", "instruments", "bible-translations", "offerings", "mountains", "ot-prophets"],
    ["paul-companions", "fruit-of-the-spirit", "psalm-writers", "great-awakening", "twelve-apostles", "protestant-reformers", "foster-disciplines"],
    ["systematic-theology", "short-books", "sayings-from-cross", "davids-mighty-men", "cities-of-refuge", "nt-johns", "towns-jesus-visited"],
    ["names-of-god", "pauline-letters", "ot-women", "messiah-movements", "beatitudes", "plagues-of-egypt", "nt-women"],
    ["miracles-of-jesus", "seas-and-pools", "bonhoeffer-books", "high-priests", "raised-from-dead", "early-heresies", "pilgrims-progress"],
    ["feasts-of-israel", "spiritual-gifts", "armor-of-god", "sons-of-david", "passion-week-places", "noahs-grandsons", "wisdom-books"],
    ["lost-books", "narnia-characters", "bible-trees", "nt-not-paul", "genealogy-women", "parables-of-jesus", "seven-of-acts-6"],
    ["tabernacle", "giants", "tulip", "inklings", "places-paul-went", "augustine-works", "women-of-genesis"],
    ["hall-of-faith", "screwtape-characters", "abraham-places", "church-fathers", "end-times-views", "missionaries", "signs-in-john"],
    ["judges-of-israel", "luther-hymns", "philistine-cities", "minor-prophets", "davids-wives", "revelation-animals", "five-solas"],
    ["ten-commandments", "creeds-confessions", "kings-israel-judah", "dreamers", "rivers", "apocrypha", "bible-weapons"],
    ["protestant-traditions", "bible-books", "edwards-works", "acts-healings", "ot-history-books", "psalm-terms", "sons-of-jacob"],
    ["church-year", "new-jerusalem-stones", "cs-lewis-books", "tribes-with-land", "seven-churches", "wilderness-camps", "nt-marys"],
    ["early-martyrs", "twelve-spies", "cities-of-the-plain", "i-am-statements", "foreign-kings", "covenants", "restoration-movement"],
    ["adam-to-noah", "bible-translations", "christmas-story", "offerings", "mountains", "narnia-books", "instruments"],
    ["fruit-of-the-spirit", "jobs-friends", "psalm-writers", "great-awakening", "foster-disciplines", "protestant-reformers", "ot-prophets"],
    ["short-books", "paul-companions", "cities-of-refuge", "sayings-from-cross", "systematic-theology", "twelve-apostles", "towns-jesus-visited"],
    ["pauline-letters", "messiah-movements", "beatitudes", "davids-mighty-men", "plagues-of-egypt", "nt-johns", "names-of-god"],
    ["nt-women", "early-heresies", "pilgrims-progress", "ot-women", "seas-and-pools", "miracles-of-jesus", "bonhoeffer-books"],
    ["passion-week-places", "high-priests", "armor-of-god", "spiritual-gifts", "feasts-of-israel", "wisdom-books", "raised-from-dead"],
    ["noahs-grandsons", "narnia-characters", "sons-of-david", "lost-books", "parables-of-jesus", "nt-not-paul", "bible-trees"],
    ["places-paul-went", "genealogy-women", "seven-of-acts-6", "inklings", "tabernacle", "tulip", "augustine-works"],
    ["giants", "screwtape-characters", "church-fathers", "signs-in-john", "abraham-places", "end-times-views", "women-of-genesis"],
    ["minor-prophets", "luther-hymns", "judges-of-israel", "revelation-animals", "hall-of-faith", "philistine-cities", "missionaries"],
    ["five-solas", "creeds-confessions", "kings-israel-judah", "apocrypha", "bible-weapons", "rivers", "davids-wives"],
    ["bible-books", "sons-of-jacob", "ot-history-books", "edwards-works", "ten-commandments", "psalm-terms", "dreamers"],
    ["protestant-traditions", "new-jerusalem-stones", "wilderness-camps", "church-year", "nt-marys", "acts-healings", "seven-churches"],
    ["cities-of-the-plain", "tribes-with-land", "early-martyrs", "cs-lewis-books", "covenants", "i-am-statements", "twelve-spies"],
    ["bible-translations", "foreign-kings", "restoration-movement", "christmas-story", "mountains", "instruments", "narnia-books"],
    ["foster-disciplines", "offerings", "jobs-friends", "adam-to-noah", "protestant-reformers", "fruit-of-the-spirit", "great-awakening"],
    ["systematic-theology", "psalm-writers", "ot-prophets", "paul-companions", "short-books", "cities-of-refuge", "towns-jesus-visited"],
    ["beatitudes", "pauline-letters", "names-of-god", "davids-mighty-men", "plagues-of-egypt", "sayings-from-cross", "twelve-apostles"],
    ["nt-women", "early-heresies", "seas-and-pools", "miracles-of-jesus", "pilgrims-progress", "messiah-movements", "nt-johns"],
    ["feasts-of-israel", "bonhoeffer-books", "spiritual-gifts", "wisdom-books", "passion-week-places", "ot-women", "armor-of-god"],
    ["lost-books", "nt-not-paul", "parables-of-jesus", "raised-from-dead", "bible-trees", "high-priests", "narnia-characters"],
    ["sons-of-david", "noahs-grandsons", "places-paul-went", "tulip", "inklings", "augustine-works", "tabernacle"],
    ["screwtape-characters", "signs-in-john", "end-times-views", "abraham-places", "seven-of-acts-6", "genealogy-women", "church-fathers"],
    ["revelation-animals", "philistine-cities", "luther-hymns", "giants", "minor-prophets", "women-of-genesis", "missionaries"],
    ["bible-weapons", "rivers", "five-solas", "hall-of-faith", "creeds-confessions", "apocrypha", "judges-of-israel"],
    ["ot-history-books", "bible-books", "kings-israel-judah", "edwards-works", "ten-commandments", "psalm-terms", "davids-wives"],
    ["dreamers", "protestant-traditions", "wilderness-camps", "sons-of-jacob", "new-jerusalem-stones", "seven-churches", "church-year"],
    ["cs-lewis-books", "acts-healings", "nt-marys", "early-martyrs", "cities-of-the-plain", "i-am-statements", "covenants"],
    ["mountains", "narnia-books", "restoration-movement", "tribes-with-land", "twelve-spies", "bible-translations", "instruments"],
    ["foreign-kings", "great-awakening", "foster-disciplines", "fruit-of-the-spirit", "christmas-story", "offerings", "protestant-reformers"],
    ["systematic-theology", "psalm-writers", "jobs-friends", "towns-jesus-visited", "cities-of-refuge", "short-books", "adam-to-noah"],
    ["names-of-god", "sayings-from-cross", "plagues-of-egypt", "beatitudes", "ot-prophets", "pauline-letters", "paul-companions"],
    ["messiah-movements", "early-heresies", "pilgrims-progress", "twelve-apostles", "seas-and-pools", "davids-mighty-men", "miracles-of-jesus"],
    ["feasts-of-israel", "spiritual-gifts", "passion-week-places", "wisdom-books", "bonhoeffer-books", "nt-women", "nt-johns"],
    ["armor-of-god", "bible-trees", "narnia-characters", "lost-books", "nt-not-paul", "ot-women", "raised-from-dead"],
    ["high-priests", "tulip", "sons-of-david", "inklings", "places-paul-went", "parables-of-jesus", "augustine-works"],
    ["signs-in-john", "seven-of-acts-6", "end-times-views", "tabernacle", "noahs-grandsons", "church-fathers", "screwtape-characters"],
    ["revelation-animals", "luther-hymns", "women-of-genesis", "genealogy-women", "missionaries", "philistine-cities", "abraham-places"],
    ["giants", "bible-weapons", "minor-prophets", "rivers", "five-solas", "apocrypha", "hall-of-faith"],
    ["kings-israel-judah", "ten-commandments", "ot-history-books", "bible-books", "edwards-works", "creeds-confessions", "judges-of-israel"],
    ["dreamers", "new-jerusalem-stones", "psalm-terms", "church-year", "wilderness-camps", "davids-wives", "protestant-traditions"],
    ["cities-of-the-plain", "acts-healings", "cs-lewis-books", "early-martyrs", "seven-churches", "covenants", "sons-of-jacob"],
    ["i-am-statements", "instruments", "restoration-movement", "mountains", "nt-marys", "twelve-spies", "narnia-books"],
    ["offerings", "fruit-of-the-spirit", "bible-translations", "protestant-reformers", "foster-disciplines", "christmas-story", "tribes-with-land"],
    ["psalm-writers", "short-books", "adam-to-noah", "great-awakening", "foreign-kings", "systematic-theology", "cities-of-refuge"],
    ["plagues-of-egypt", "jobs-friends", "towns-jesus-visited", "ot-prophets", "names-of-god", "sayings-from-cross", "pauline-letters"],
    ["miracles-of-jesus", "messiah-movements", "seas-and-pools", "beatitudes", "early-heresies", "paul-companions", "pilgrims-progress"],
    ["bonhoeffer-books", "spiritual-gifts", "davids-mighty-men", "passion-week-places", "feasts-of-israel", "twelve-apostles", "wisdom-books"],
    ["lost-books", "bible-trees", "nt-women", "armor-of-god", "nt-not-paul", "narnia-characters", "nt-johns"],
    ["inklings", "tulip", "places-paul-went", "ot-women", "augustine-works", "raised-from-dead", "parables-of-jesus"],
    ["end-times-views", "screwtape-characters", "high-priests", "church-fathers", "sons-of-david", "signs-in-john", "tabernacle"],
    ["seven-of-acts-6", "noahs-grandsons", "luther-hymns", "revelation-animals", "abraham-places", "missionaries", "philistine-cities"],
    ["minor-prophets", "bible-weapons", "apocrypha", "rivers", "five-solas", "genealogy-women", "women-of-genesis"]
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
//   Day 92: 2027-03-10
