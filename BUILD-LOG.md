# FLIPSIDE — Build Log

## v1 (first build)
- Full game: 82 antonym pairs, 10 rounds, 3 hearts, 30/25/20s timers, FLIP token (reveal 1st letter),
  scoring 10/letter + seconds left, streak ×2 @3 / ×3 @5. Split files: words.js / game.js / render.js /
  shots.js / main.js + style.css. main.ts written fresh; README with 3 badges; MIT LICENSE.
- Playtest (Playwright, real Chromium): game loaded BUT render.js imported `tierForRound` from
  game.js instead of words.js → module failed, all 3 screenshots identical blank start screens.
  Lesson: never trust a screenshot set without checking they differ.
- Kit check: not run on v1 (bug found first in playtest).

## v2 (fixes — different hypothesis: fix the load bug + visual polish)
- Fixed the bad import (tierForRound from words.js).
- Tray: used tiles now `display:none` instead of `visibility:hidden` so remaining tiles close ranks.
- End screen: miss lines no longer struck through — red text, readable.
- Added `<link rel="icon" href="data:,">` (killed the favicon 404).
- main.ts: added dossier size sanity check after writing.
- Playtest v2 (seed 7, full keyboard game): FLIP token reveals 1st letter ✓ (slot0=S);
  wrong word (tray-only letters) → hearts 3→2, feedback "Nope — HLUCRNK is not the opposite of
  LUCKY. The answer was UNLUCKY. −1 ♥" ✓; full game 10 rounds, score 1090, 9/10 flipped,
  accuracy 90%, best streak 7. Zero console errors, zero non-local requests.
- Screenshots re-taken and visually checked: start (rules + twist + Start button, readable),
  play (POLITE → RUDE in progress, R U built, timer 17s, FLIP button visible), end (score 475,
  6/10, 67%, miss list readable, Play Again). All 1280×800, ≤80 KiB.
- Kit check (`makefun check --kit … --repo … --worktree`): 4 passed, 1 failed, 14 skipped.
  Failed check is ONLY transcripts_present (no transcripts passed — parent bundles at submit).
  Passed: competition_open, snapshot (14 files, 301,254 bytes), license_osi (MIT), entrypoint (node22).
- Determinism: main.ts run twice to det-a / det-b → `diff -r` identical, dossier 310,790 bytes both.
- No external URLs in game code (only make.fun badge links in README). 82 antonym pairs.

## Verdict
v2 is a measurable improvement over v1 on every axis (loads at all, playtest green, screenshots
distinct and readable). No v3 attempted: no remaining defect found in playtest, kit check, or
visual review — a further iteration would be change for its own sake. Entry is fit to submit
(transcripts + repo creation are the parent's steps, not the builder's).
