// pills.js — the small named pills: enemy distance, struck prize, sail on,
// the picked badge on a chosen card. Each records its box for gap checks.
import { TOKENS, FONTS } from './tokens.js';
import { drawLabel, drawPill, recordBox, roundRectPath } from './labels.js';

export function drawEnemyPill(ctx, marks, x, y, w, h, text) {
  drawPill(ctx, marks, text, x, y, w, h, 16);
}

export function drawStruckPill(ctx, marks, x, y, w, h) {
  drawPill(ctx, marks, 'STRUCK — PRIZE +1,400g', x, y, w, h, 16);
}

export function drawSailOnButton(ctx, marks, x, y, w, h) {
  drawPill(ctx, marks, 'SAIL ON', x, y, w, h, 16);
}

export function drawPickedBadge(ctx, marks, x, y) {
  roundRectPath(ctx, x, y, 120, 28, 14);
  ctx.fillStyle = '#D9A94F';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.pillBorder;
  ctx.stroke();
  drawLabel(ctx, marks, '✓ PICKED', x + 60, y + 19, 14, TOKENS.ink, 'center', 'bold', FONTS.micro);
  recordBox(marks, 'pill', 'picked badge', x, y, 120, 28);
}
