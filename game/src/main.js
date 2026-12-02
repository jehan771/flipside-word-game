// main.js — bootstrap + input + the round timer. Wires game.js rules to render.js.
import { newGame, startRound, pickLetter, undoLetter, clearBuilt, useFlip, submitWord, timeOut } from './game.js';
import { render, shakePlay } from './render.js';
import { stateForShot } from './shots.js';
import { mulberry32 } from './words.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 1) || 1;
const hasShot = params.has('shot');

let state = hasShot ? stateForShot(seed) : newGame(seed);
let rand = mulberry32(seed * 7919 + 13);
let timerId = null;

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    if (state.screen !== 'play' || state.over) return;
    state.timeLeft = Math.max(0, state.timeLeft - 0.1);
    if (state.timeLeft <= 0) {
      const pair = state.rounds[state.roundIndex];
      timeOut(state);
      shakePlay();
      afterRoundChange(`Time up! The opposite of ${pair.target} was ${pair.answer}. −1 ♥`, 'bad');
      return;
    }
    render(state);
  }, 100);
}

function stopTimer() {
  if (timerId !== null) window.clearInterval(timerId);
  timerId = null;
}

// After a round ends (right / wrong / timeout): keep the feedback line visible,
// then start the next round — or stop the clock when the game is over.
function afterRoundChange(feedback, kind) {
  if (state.screen === 'end') {
    stopTimer();
    render(state);
    return;
  }
  startRound(state, rand);
  state.feedback = feedback;
  state.feedbackKind = kind;
  render(state);
}

function beginGame() {
  state = newGame(seed);
  rand = mulberry32(seed * 7919 + 13);
  state.screen = 'play';
  startRound(state, rand);
  render(state);
  startTimer();
}

function onSubmit() {
  if (state.screen !== 'play') return;
  const before = state.roundIndex;
  const result = submitWord(state);
  if (result === 'short') { render(state); return; }
  if (result === 'wrong') shakePlay();
  if (state.roundIndex !== before || state.screen === 'end') {
    afterRoundChange(state.feedback, state.feedbackKind);
  } else {
    render(state);
  }
}

document.getElementById('btn-start').addEventListener('click', beginGame);
document.getElementById('btn-again').addEventListener('click', beginGame);

document.getElementById('btn-submit').addEventListener('click', onSubmit);
document.getElementById('btn-clear').addEventListener('click', () => {
  clearBuilt(state);
  render(state);
});
document.getElementById('btn-flip').addEventListener('click', () => {
  if (useFlip(state)) render(state);
});

document.getElementById('tray').addEventListener('click', (event) => {
  const btn = event.target.closest('.tile');
  if (!btn || btn.classList.contains('used')) return;
  if (pickLetter(state, btn.textContent)) render(state);
});

document.addEventListener('keydown', (event) => {
  if (state.screen !== 'play') {
    if ((event.key === 'Enter' || event.key === ' ') && state.screen === 'start') beginGame();
    if (event.key === 'Enter' && state.screen === 'end') beginGame();
    return;
  }
  const key = event.key.toUpperCase();
  if (key === 'ENTER') { onSubmit(); return; }
  if (key === 'BACKSPACE') { undoLetter(state); render(state); return; }
  if (key === 'F') { if (useFlip(state)) render(state); return; }
  if (/^[A-Z]$/.test(key) && key.length === 1) {
    if (pickLetter(state, key)) render(state);
  }
});

// Shot presets freeze the clock so screenshots are stable; normal play ticks.
if (hasShot) {
  render(state);
} else {
  render(state);
}
