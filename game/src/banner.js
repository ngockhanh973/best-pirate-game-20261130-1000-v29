// banner.js — the red dump banner and the BEFORE / AFTER pills of the battle.
import { TOKENS } from './tokens.js';
import { drawLabel, drawPill, recordBox, roundRectPath } from './labels.js';

export function drawDumpBanner(ctx, marks, x, y, w, h) {
  roundRectPath(ctx, x, y, w, h, 8);
  ctx.fillStyle = TOKENS.danger;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#7A1F10';
  ctx.stroke();
  drawLabel(ctx, marks, 'DUMP CARGO TO LEVEL GUNS', x + w / 2, y + 20, 17, TOKENS.cream, 'center', 'bold');
  drawLabel(ctx, marks, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', x + w / 2, y + 38, 13, TOKENS.cream, 'center', 'bold');
  recordBox(marks, 'banner', 'dump banner', x, y, w, h);
}

export function drawBeforePill(ctx, marks, x, y, w, h) {
  drawPill(ctx, marks, 'BEFORE — HEEL 20° · WIDE', x, y, w, h, 15);
}

export function drawAfterPill(ctx, marks, x, y, w, h) {
  drawPill(ctx, marks, 'AFTER DUMP — HEEL 9° · ON TARGET', x, y, w, h, 15);
}
