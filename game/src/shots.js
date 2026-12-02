// shots.js — screenshot presets for ?shot=start|play|end&seed=N.
// Each preset builds a fixed, readable state so the judge's screenshots show
// the start screen, a round in progress, and the finished game.
import { newGame, startRound, pickLetter, useFlip, submitWord } from './game.js';
import { mulberry32 } from './words.js';

export function applyShot(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return state;
  const seed = Number(params.get('seed') || 1) || 1;
  const rand = mulberry32(seed * 7919 + 13);
  if (shot === 'start') {
    state.screen = 'start';
    return state;
  }
  if (shot === 'play') {
    // Jump to round 3 with a half-built word and a visible hint, like mid-game.
    state.screen = 'play';
    state.roundIndex = 2;
    state.score = 86;
    state.streak = 2;
    state.flipped = 2;
    state.bestStreak = 2;
    startRound(state, rand);
    state.timeLeft = 17;
    const pair = state.rounds[state.roundIndex];
    pickLetter(state, pair.answer[0]);
    pickLetter(state, pair.answer[1]);
    state.feedback = `Round 3 — spell the opposite of ${pair.target}!`;
    state.feedbackKind = '';
    return state;
  }
  if (shot === 'end') {
    // Play a scripted game to the end so the end screen shows real results.
    state.screen = 'play';
    startRound(state, rand);
    for (let r = 0; r < 10 && !state.over; r++) {
      const pair = state.rounds[state.roundIndex];
      if (r % 3 === 2) {
        // One wrong round, to show a miss in the list.
        pickLetter(state, state.tray.find((t) => !t.used && t.letter !== pair.answer[0]).letter);
        state.built = pair.answer.split('').map((c, i) => (i === 0 ? state.built[0] : c)).join('');
        submitWord(state);
      } else {
        for (const c of pair.answer) pickLetter(state, c);
        submitWord(state);
      }
      if (!state.over) {
        const fb = state.feedback;
        const kind = state.feedbackKind;
        startRound(state, rand);
        state.feedback = fb;
        state.feedbackKind = kind;
      }
    }
    state.screen = 'end';
    state.over = true;
    return state;
  }
  return state;
}

// Build a fresh state for a shot: the seeded game, then the preset applied.
export function stateForShot(seed) {
  const state = newGame(seed);
  return applyShot(state);
}
