# FLIPSIDE — Spell the Opposite

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jehan771/flipside-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jehan771/flipside-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game about **meaning**, not just spelling. Each round shows a word — **HOT** — and a hint
of what its opposite means. Spell the opposite word (**COLD**) from a shuffled letter tray before
the timer runs out. 10 rounds, 3 hearts, and one FLIP token per round that reveals the first letter.

## Rules

- 10 rounds, 3 hearts. A wrong word or a timeout costs one heart. Lose all 3 and the game ends.
- Each round: spell the opposite of the target word from the letter tray.
- Scoring: 10 points per letter + seconds left on the clock, multiplied by your streak
  (×2 at a 3-streak, ×3 at a 5-streak).
- Difficulty grows: rounds 1–3 are easy (30s, 2 decoy letters), 4–7 medium (25s, 4 decoys),
  8–10 hard (20s, 6 decoys).
- FLIP token: once per round, press FLIP (or **F**) to reveal the first letter of the answer.

## Controls

- **Click** a letter tile, or **type** on the keyboard, to build your word.
- **Enter** submits · **Backspace** undoes one letter · **F** spends the FLIP token.
- **CLEAR** empties the word you built. **PLAY AGAIN** starts a fresh game.

## Play

Open `game/index.html` in desktop Chrome (served by any static server, no network needed).
`?shot=start|play|end&seed=1` presets a screen for screenshots.

72 antonym pairs are built in — HOT/COLD, FAST/SLOW, RICH/POOR, BRAVE/AFRAID, and more.
