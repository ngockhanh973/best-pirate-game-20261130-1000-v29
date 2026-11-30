// sun.js — low dusk sun over Gullrest: cream disc, gold ring, soft halo.
import { TOKENS } from './tokens.js';
import { recordBox } from './labels.js';

export const SUN_CENTRE = { x: 505, y: 50 };
export const SUN_DISC_RADIUS = 32;
export const SUN_RING_RADIUS = 40;

export function drawSun(ctx, marks, centre) {
  const sunCentre = centre || SUN_CENTRE;
  const halo = ctx.createRadialGradient(sunCentre.x, sunCentre.y, 30, sunCentre.x, sunCentre.y, 66);
  halo.addColorStop(0, 'rgba(246, 232, 200, 0.55)');
  halo.addColorStop(1, 'rgba(246, 232, 200, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sunCentre.x, sunCentre.y, 66, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(sunCentre.x, sunCentre.y, SUN_RING_RADIUS, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = TOKENS.sunRing;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sunCentre.x, sunCentre.y, SUN_DISC_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = TOKENS.sunFace;
  ctx.fill();
  recordBox(marks, 'sun', 'sun', sunCentre.x - SUN_RING_RADIUS, sunCentre.y - SUN_RING_RADIUS, SUN_RING_RADIUS * 2, SUN_RING_RADIUS * 2, { ringBottom: sunCentre.y + SUN_RING_RADIUS });
}
