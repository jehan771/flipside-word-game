// game.js — state + rules + scoring. No DOM here: pure game logic the renderer reads.
import { pickRounds, decoyLetters, tierForRound, shuffled, mulberry32 } from './words.js';

export const TOTAL_ROUNDS = 10;
export const MAX_HEARTS = 3;

export function newGame(seed) {
  const rand = mulberry32(seed);
  return {
    seed,
    screen: 'start',
    roundIndex: 0,
    rounds: pickRounds(rand),
    score: 0,
    hearts: MAX_HEARTS,
    streak: 0,
    bestStreak: 0,
    flipped: 0,
    submitted: 0,
    correct: 0,
    timeLeft: 30,
    timeLimit: 30,
    tray: [],
    built: '',
    flipLeft: 1,
    flipUsed: false,
    feedback: 'Pick letters from the tray — or just type!',
    feedbackKind: '',
    history: [],
    over: false,
  };
}

// Build the tray for the current round: answer letters + decoys, shuffled.
export function startRound(state, rand) {
  const pair = state.rounds[state.roundIndex];
  const tier = tierForRound(state.roundIndex + 1);
  state.timeLimit = tier.seconds;
  state.timeLeft = tier.seconds;
  state.tray = shuffled(pair.answer.split('').concat(decoyLetters(pair.answer, tier.decoys, rand)), rand)
    .map((letter) => ({ letter, used: false }));
  state.built = '';
  state.flipLeft = 1;
  state.flipUsed = false;
  state.feedback = `Round ${state.roundIndex + 1} — spell the opposite of ${pair.target}!`;
  state.feedbackKind = '';
  return state;
}

export function currentPair(state) {
  return state.rounds[state.roundIndex];
}

// Add one tray letter to the built word. Returns false when the tray has no such free letter.
export function pickLetter(state, letter) {
  const pair = currentPair(state);
  if (state.built.length >= pair.answer.length) return false;
  const tile = state.tray.find((t) => t.letter === letter && !t.used);
  if (!tile) return false;
  tile.used = true;
  state.built += letter;
  return true;
}

export function undoLetter(state) {
  if (!state.built) return false;
  const last = state.built[state.built.length - 1];
  const tile = [...state.tray].reverse().find((t) => t.letter === last && t.used);
  if (tile) tile.used = false;
  state.built = state.built.slice(0, -1);
  return true;
}

export function clearBuilt(state) {
  while (state.built) undoLetter(state);
}

// FLIP token: reveal the first letter of the answer into the first slot.
// The revealed letter is taken out of the tray so it cannot be picked twice.
export function useFlip(state) {
  if (state.flipLeft <= 0 || state.flipUsed) return false;
  const pair = currentPair(state);
  const first = pair.answer[0];
  clearBuilt(state);
  const tile = state.tray.find((t) => t.letter === first && !t.used);
  if (tile) tile.used = true;
  state.built = first;
  state.flipLeft = 0;
  state.flipUsed = true;
  state.feedback = `FLIP! The opposite starts with ${first}.`;
  state.feedbackKind = 'good';
  return true;
}

// Points: 10 per letter + seconds left, times the streak multiplier.
export function streakMultiplier(streak) {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function pointsFor(state) {
  const pair = currentPair(state);
  const base = pair.answer.length * 10 + Math.round(state.timeLeft);
  return base * streakMultiplier(state.streak + 1);
}

// Submit the built word. Advances the round or ends the game. Returns 'right' | 'wrong' | 'short'.
export function submitWord(state) {
  const pair = currentPair(state);
  if (state.built.length < pair.answer.length) {
    state.feedback = `Too short! The opposite has ${pair.answer.length} letters.`;
    state.feedbackKind = 'bad';
    return 'short';
  }
  state.submitted += 1;
  if (state.built === pair.answer) {
    const pts = pointsFor(state);
    state.score += pts;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.flipped += 1;
    state.correct += 1;
    state.history.push({ target: pair.target, answer: pair.answer, ok: true, pts });
    state.feedback = `Nice! ${pair.answer} is the opposite of ${pair.target} — +${pts} points!`;
    state.feedbackKind = 'good';
    advance(state);
    return 'right';
  }
  state.hearts -= 1;
  state.streak = 0;
  state.history.push({ target: pair.target, answer: pair.answer, ok: false, pts: 0, guess: state.built });
  state.feedback = `Nope — ${state.built} is not the opposite of ${pair.target}. The answer was ${pair.answer}. −1 ♥`;
  state.feedbackKind = 'bad';
  advance(state);
  return 'wrong';
}

// Timeout: lose a heart, move on.
export function timeOut(state) {
  const pair = currentPair(state);
  state.hearts -= 1;
  state.streak = 0;
  state.history.push({ target: pair.target, answer: pair.answer, ok: false, pts: 0, guess: '(time up)' });
  state.feedback = `Time up! The opposite of ${pair.target} was ${pair.answer}. −1 ♥`;
  state.feedbackKind = 'bad';
  advance(state);
}

function advance(state) {
  if (state.hearts <= 0 || state.roundIndex + 1 >= TOTAL_ROUNDS) {
    state.screen = 'end';
    state.over = true;
    return;
  }
  state.roundIndex += 1;
  state.screen = 'play';
}

export function accuracy(state) {
  if (state.submitted === 0) return 0;
  return Math.round((state.correct / state.submitted) * 100);
}

export function verdictLine(state) {
  if (state.flipped >= 9) return `Brilliant! You flipped ${state.flipped} of 10 words — a true opposite master!`;
  if (state.flipped >= 6) return `Well played! You flipped ${state.flipped} of 10 words.`;
  if (state.flipped >= 3) return `Not bad — you flipped ${state.flipped} of 10 words. Try again!`;
  return `You flipped ${state.flipped} of 10 words. The opposites win this time — flip them back!`;
}
