// sky.js — the dusk band: plum top, rust middle, glowing horizon at y 110.
import { TOKENS, CANVAS_WIDTH } from './tokens.js';

const STAR_DOTS = [
  [30, 18], [90, 42], [160, 12], [240, 34], [330, 16], [420, 40], [590, 20],
  [660, 38], [760, 14], [850, 36], [940, 18], [1030, 40], [1130, 16], [1210, 34],
  [200, 58], [480, 62], [700, 58], [990, 60], [1180, 58],
];

export function drawSky(ctx) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 110);
  gradient.addColorStop(0, TOKENS.duskTop);
  gradient.addColorStop(0.55, TOKENS.duskMid);
  gradient.addColorStop(1, TOKENS.duskGlow);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 110);
  ctx.fillStyle = 'rgba(246, 232, 200, 0.85)';
  for (const star of STAR_DOTS) {
    ctx.fillRect(star[0], star[1], 2, 2);
  }
  ctx.fillStyle = 'rgba(13, 40, 49, 0.9)';
  ctx.fillRect(0, 108, CANVAS_WIDTH, 2);
}
