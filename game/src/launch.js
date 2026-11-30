// launch.js — entry: canvas setup, the frame loop, staging, and the hooks
// the test loop reads (render_game_to_text, advanceTime, __shotReady,
// __layout). Staged shots (?shot=1..4&seed=1) render once, deterministically;
// live play animates the reload clock and the helm.
import { freshPassage, tickPassage } from './passage.js';
import { stageShot, paintShot } from './scenes.js';
import { attachKeys } from './steering.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(window.location.search);
const staged = params.has('shot') ? Math.max(1, Math.min(4, Number(params.get('shot')) || 1)) : 0;

let state = staged ? stageShot(staged) : freshPassage();
let marks = {};
let seconds = 0;

function fitCanvas() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  canvas.style.width = Math.floor(1280 * scale) + 'px';
  canvas.style.height = Math.floor(800 * scale) + 'px';
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function describeState() {
  return {
    mode: state.mode,
    gold: state.gold,
    hull: state.hull,
    heel: state.heel,
    speed: state.speed,
    wind: state.windDir + ' ' + state.windKt,
    cacao: state.cacao,
    powder: state.powder,
    crew: state.crew,
    enemyHull: state.enemyHull,
    kills: state.kills,
    ports: state.ports,
    ballast: state.ballast,
    picked: state.picked,
    dumped: state.dumped,
    shotsFired: state.shotsFired,
    prizeWon: state.prizeWon,
    reload: Math.round(state.reload * 10) / 10,
  };
}

function render() {
  marks = {};
  if (staged) paintShot(ctx, staged, state, marks);
  else paintShot(ctx, state.mode === 'port' ? 2 : state.mode === 'battle' ? 3 : state.mode === 'tally' ? 4 : 1, state, marks);
  window.__layout = marks;
  window.__shotReady = true;
  const d = describeState();
  statusEl.textContent =
    'Brine Meridian: mode ' + d.mode + ', gold ' + d.gold + ', hull ' + d.hull +
    '%, heel ' + d.heel + '°, speed ' + d.speed + ' kn, wind ' + d.wind +
    ', cacao ' + d.cacao + ', powder ' + d.powder + ', crew ' + d.crew +
    ', enemy hull ' + d.enemyHull + '%, kills ' + d.kills + ', ports ' + d.ports + '/6.';
}

window.render_game_to_text = function () {
  return JSON.stringify(describeState());
};

window.advanceTime = function (ms) {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i++) {
    tickPassage(state, 1 / 60);
    seconds += 1 / 60;
  }
  render();
};

window.__state = state;

attachKeys(window, canvas, () => state, (next) => {
  state = next;
  window.__state = state;
}, render);

if (!staged) {
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    tickPassage(state, dt);
    render();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
} else {
  render();
}
