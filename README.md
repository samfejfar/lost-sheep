# The Lost Sheep

A daily Bible and church-history trivia game where **rare answers score more than obvious ones**.

Each round has 7 prompts with many right answers and 25 seconds each. The more obscure your (correct) answer, the farther the shepherd walks to find the lost sheep (Luke 15:4).

| Tier | Points |
|---|---|
| The Flock | 5 |
| The Fold | 15 |
| The Field | 30 |
| The Hills | 50 |
| The Wilderness | 75 |
| The One | 100 |

## Modes
- **Daily Walk**: the same 7 prompts for everyone, one try per day.
- **Endless Pasture**: random prompts, unlimited rounds.

## Files
- `index.html` is the game.
- `prompts.js` holds every prompt, answer, tier, alias, and rejected answer.
- `schedule.js` holds the Daily Walk schedule.
- `check_prompts.py` checks the prompts and schedule for mistakes. Run it after every edit.
- `schedule_prompts.py` adds future days to the schedule. It never changes existing days.

## Updating
```
python schedule_prompts.py
python check_prompts.py
```

Created by Sam Fejfar.
