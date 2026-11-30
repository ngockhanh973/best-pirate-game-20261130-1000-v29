// main.js — boots the game: one fixed 1280x800 canvas, letterboxed to fit
// any window without stretching, one state, one shot draw per change.
import { CANVAS_WIDTH, CANVAS_HEIGHT } from './tokens.js';
import { freshState, snapshotForShot, applyKey } from './state.js';
import { drawShot } from './shots.js';
import { bindKeys } from './input.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const marks = [];
const params = new URLSearchParams(location.search);
const shotParam = Number(params.get('shot') || 0);
const state = shotParam >= 1 && shotParam <= 4 ? snapshotForShot(shotParam) : freshState();

window.__marks = marks;
window.__game = { state, applyKey, snapshotForShot, redraw };
window.__errors = [];
window.addEventListener('error', (event) => window.__errors.push(String(event.message)));

function fitCanvas() {
  const scale = Math.min(innerWidth / CANVAS_WIDTH, innerHeight / CANVAS_HEIGHT);
  canvas.style.width = `${Math.floor(CANVAS_WIDTH * scale)}px`;
  canvas.style.height = `${Math.floor(CANVAS_HEIGHT * scale)}px`;
}

function redraw() {
  drawShot(ctx, state, marks);
  const status = document.getElementById('status');
  if (status) {
    status.textContent = `Gold ${state.gold}. Hull ${state.hull} percent. Heel ${state.heel} degrees. Phase ${state.phase}.`;
  }
}

addEventListener('resize', fitCanvas);
fitCanvas();
bindKeys(state, redraw);
redraw();
