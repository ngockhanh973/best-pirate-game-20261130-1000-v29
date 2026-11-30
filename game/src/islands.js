// islands.js — sand islets with three dark dots each, labels drawn by ports.js.
import { recordBox } from './labels.js';

export function drawIsland(ctx, marks, centreX, centreY, radiusX, radiusY) {
  ctx.beginPath();
  ctx.ellipse(centreX, centreY, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#E8D5A0';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#B99B5F';
  ctx.stroke();
  ctx.fillStyle = '#3E2410';
  for (const dotOffset of [-28, 0, 28]) {
    ctx.beginPath();
    ctx.arc(centreX + dotOffset, centreY - 1, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#D9A94F';
  ctx.beginPath();
  ctx.arc(centreX, centreY - 1, 4, 0, Math.PI * 2);
  ctx.fill();
  recordBox(marks, 'island', 'island', centreX - radiusX, centreY - radiusY, radiusX * 2, radiusY * 2);
}

export function drawSeaIslands(ctx, marks) {
  drawIsland(ctx, marks, 95, 275, 75, 14);
  drawIsland(ctx, marks, 95, 600, 75, 14);
  drawIsland(ctx, marks, 290, 700, 75, 12);
}
