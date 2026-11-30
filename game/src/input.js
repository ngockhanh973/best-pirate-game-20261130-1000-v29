// input.js — keyboard only: WASD helm, SPACE fire, C dump, 1/2/3 pick,
// ENTER buy, D sail on, R restart. Every key runs through state.applyKey.
import { applyKey } from './state.js';

const HANDLED_KEYS = new Set([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export function bindKeys(state, redraw) {
  addEventListener('keydown', (event) => {
    if (HANDLED_KEYS.has(event.key)) event.preventDefault();
    const pressed = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const result = applyKey(state, pressed);
    if (result) redraw();
  });
}
