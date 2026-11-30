// crates.js — six crates overboard after the dump, with their faint wake
// ellipse and the italic tally line underneath.
import { TOKENS } from './tokens.js';
import { drawLabel, recordBox } from './labels.js';

export function drawCrates(ctx, marks, startX, topY) {
  ctx.beginPath();
  ctx.ellipse(startX + 130, topY + 48, 175, 15, 0, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(243, 228, 195, 0.5)';
  ctx.stroke();
  for (let crateIndex = 0; crateIndex < 6; crateIndex += 1) {
    const crateX = startX + crateIndex * 52;
    ctx.fillStyle = '#7A4A22';
    ctx.fillRect(crateX, topY, 34, 34);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#4A2C12';
    ctx.strokeRect(crateX, topY, 34, 34);
    ctx.beginPath();
    ctx.moveTo(crateX + 5, topY + 5);
    ctx.lineTo(crateX + 29, topY + 29);
    ctx.moveTo(crateX + 29, topY + 5);
    ctx.lineTo(crateX + 5, topY + 29);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#2A1A08';
    ctx.stroke();
  }
  recordBox(marks, 'crates', 'six crates', startX, topY, 294, 34);
  drawLabel(ctx, marks, '— 6 CRATES OVERBOARD', startX, topY + 78, 16, TOKENS.cream, 'left', '', 'Georgia, "Times New Roman", serif');
}
