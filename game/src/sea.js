// sea.js — the charted sea: deep teal field, faint chart grid, slow shimmer.
import { TOKENS, CANVAS_WIDTH, CANVAS_HEIGHT } from './tokens.js';

export function drawSea(ctx) {
  const gradient = ctx.createLinearGradient(0, 110, 0, CANVAS_HEIGHT);
  gradient.addColorStop(0, TOKENS.seaMid);
  gradient.addColorStop(1, TOKENS.seaDeep);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 110, CANVAS_WIDTH, CANVAS_HEIGHT - 110);
  ctx.strokeStyle = TOKENS.seaGrid;
  ctx.lineWidth = 1;
  for (let gridX = 64; gridX < CANVAS_WIDTH; gridX += 64) {
    ctx.beginPath();
    ctx.moveTo(gridX, 110);
    ctx.lineTo(gridX, CANVAS_HEIGHT);
    ctx.stroke();
  }
  for (let gridY = 174; gridY < CANVAS_HEIGHT; gridY += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gridY);
    ctx.lineTo(CANVAS_WIDTH, gridY);
    ctx.stroke();
  }
  // Faint shimmer strokes, fixed positions so every render is identical.
  ctx.strokeStyle = 'rgba(214, 228, 220, 0.10)';
  ctx.lineWidth = 2;
  const shimmerRows = [[700, 260, 120], [950, 470, 150], [220, 640, 130], [1120, 690, 90]];
  for (const shimmer of shimmerRows) {
    ctx.beginPath();
    ctx.moveTo(shimmer[0], shimmer[1]);
    ctx.lineTo(shimmer[0] + shimmer[2], shimmer[1]);
    ctx.stroke();
  }
}
