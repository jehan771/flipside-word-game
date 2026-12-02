// render.js — DOM rendering. Reads state, writes the screens. No rules here.
import { currentPair, accuracy, verdictLine, TOTAL_ROUNDS } from './game.js';
import { tierForRound } from './words.js';

const $ = (id) => document.getElementById(id);

export function showScreen(name) {
  $('screen-start').hidden = name !== 'start';
  $('screen-play').hidden = name !== 'play';
  $('screen-end').hidden = name !== 'end';
}

export function render(state) {
  $('hud-score').textContent = state.score;
  $('hud-round').textContent = `${Math.min(state.roundIndex + 1, TOTAL_ROUNDS)}/${TOTAL_ROUNDS}`;
  $('hud-hearts').textContent = '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.max(0, 3 - state.hearts));
  $('hud-streak').textContent = state.streak;
  showScreen(state.screen);
  if (state.screen === 'play') renderPlay(state);
  if (state.screen === 'end') renderEnd(state);
}

function renderPlay(state) {
  const pair = currentPair(state);
  const tier = tierForRound(state.roundIndex + 1);
  $('target-word').textContent = pair.target;
  $('hint-line').textContent = `Hint: ${pair.hint}  ·  ${tier.label} · ${pair.answer.length} letters`;
  const bar = $('timer-bar');
  const pct = Math.max(0, (state.timeLeft / state.timeLimit) * 100);
  bar.style.width = `${pct}%`;
  bar.style.background = pct > 50 ? '#2fbf71' : pct > 25 ? '#ffb020' : '#ff5d73';
  $('timer-text').textContent = `${Math.ceil(state.timeLeft)}s left`;
  const slots = $('slots');
  slots.innerHTML = '';
  for (let i = 0; i < pair.answer.length; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (state.built[i] ? ' filled' : '') + (state.flipUsed && i === 0 && state.built[0] ? ' hint' : '');
    slot.textContent = state.built[i] || '';
    slots.appendChild(slot);
  }
  const tray = $('tray');
  tray.innerHTML = '';
  state.tray.forEach((tile, i) => {
    const btn = document.createElement('button');
    btn.className = 'tile' + (tile.used ? ' used' : '');
    btn.textContent = tile.letter;
    btn.dataset.index = i;
    btn.setAttribute('aria-label', `letter ${tile.letter}`);
    tray.appendChild(btn);
  });
  $('flip-count').textContent = state.flipLeft;
  $('btn-flip').disabled = state.flipLeft <= 0;
  const fb = $('feedback');
  fb.textContent = state.feedback;
  fb.className = state.feedbackKind || '';
}

function renderEnd(state) {
  $('end-verdict').textContent = verdictLine(state);
  $('end-score').textContent = state.score;
  $('end-flipped').textContent = `${state.flipped} / ${TOTAL_ROUNDS}`;
  $('end-streak').textContent = state.bestStreak;
  $('end-accuracy').textContent = `${accuracy(state)}%`;
  const list = $('end-list');
  list.innerHTML = '';
  state.history.forEach((h) => {
    const line = document.createElement('div');
    if (h.ok) {
      line.innerHTML = `<b>✓ ${h.target} → ${h.answer}</b> (+${h.pts})`;
    } else {
      line.className = 'miss';
      line.innerHTML = `<b>✗ ${h.target} → ${h.answer}</b> (you wrote ${h.guess})`;
    }
    list.appendChild(line);
  });
}

// Brief shake on the play screen after a wrong answer or timeout.
export function shakePlay() {
  const el = $('screen-play');
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}
