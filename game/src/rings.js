// rings.js — range rings around the firing point: three cream circles + red dot.
import { recordBox } from './labels.js';

export const RINGS_CENTRE = { x: 670, y: 360 };
export const RING_RADII = [55, 110, 165];

export function drawRings(ctx, marks) {
  for (const radius of RING_RADII) {
    ctx.beginPath();
    ctx.arc(RINGS_CENTRE.x, RINGS_CENTRE.y, radius, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(243, 228, 195, 0.85)';
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(RINGS_CENTRE.x, RINGS_CENTRE.y, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#D9553A';
  ctx.fill();
  recordBox(marks, 'rings', 'range rings', RINGS_CENTRE.x - 165, RINGS_CENTRE.y - 165, 330, 330, { centreX: RINGS_CENTRE.x, centreY: RINGS_CENTRE.y, radii: RING_RADII });
}
