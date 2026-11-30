// wake.js — the ship's wake streaks (drawn under the hull) and the red
// damage figure that floats clear of them.
import { TOKENS } from './tokens.js';
import { drawLabel, recordBox } from './labels.js';

const WAKE_STREAKS = [
  { x: 55, y: 405, w: 135 },
  { x: 70, y: 425, w: 105 },
  { x: 85, y: 448, w: 75 },
];

export function drawWake(ctx, marks) {
  ctx.strokeStyle = 'rgba(243, 228, 195, 0.45)';
  ctx.lineWidth = 3;
  for (const streak of WAKE_STREAKS) {
    ctx.beginPath();
    ctx.moveTo(streak.x, streak.y);
    ctx.lineTo(streak.x + streak.w, streak.y);
    ctx.stroke();
  }
  recordBox(marks, 'wake', 'wake', 55, 405, 135, 46);
}

export function drawDamageMark(ctx, marks, text, x, y) {
  drawLabel(ctx, marks, text, x, y, 20, TOKENS.danger, 'left', 'bold');
}
