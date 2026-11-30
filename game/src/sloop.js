// sloop.js — the Crimson Sloop: two red sails (dark + bright) split by one mast.
// The group heels with the same heel angle as the player's ship.
import { TOKENS } from './tokens.js';
import { recordBox } from './labels.js';

export function drawSloop(ctx, marks, centreX, centreY, heelDegrees, scale) {
  const heelRadians = (heelDegrees * Math.PI) / 180;
  ctx.save();
  ctx.translate(centreX, centreY);
  ctx.rotate(heelRadians);
  ctx.scale(scale, scale);
  // Dark red foresail (left of the mast).
  ctx.beginPath();
  ctx.moveTo(-6, -78);
  ctx.lineTo(-62, -6);
  ctx.lineTo(-6, -6);
  ctx.closePath();
  ctx.fillStyle = TOKENS.sloopDark;
  ctx.fill();
  // Bright red mainsail (right of the mast).
  ctx.beginPath();
  ctx.moveTo(6, -78);
  ctx.lineTo(6, -6);
  ctx.lineTo(64, -6);
  ctx.closePath();
  ctx.fillStyle = TOKENS.sloopBright;
  ctx.fill();
  // Mast between the two sails.
  ctx.beginPath();
  ctx.moveTo(0, -84);
  ctx.lineTo(0, -4);
  ctx.lineWidth = 4;
  ctx.strokeStyle = TOKENS.hullDark;
  ctx.stroke();
  // Low dark hull.
  ctx.beginPath();
  ctx.moveTo(-72, -6);
  ctx.lineTo(72, -6);
  ctx.lineTo(58, 16);
  ctx.lineTo(-58, 16);
  ctx.closePath();
  ctx.fillStyle = TOKENS.hullDark;
  ctx.fill();
  ctx.restore();
  recordBox(marks, 'sloop', 'crimson sloop', centreX - 72 * scale, centreY - 84 * scale, 144 * scale, 100 * scale, { heel: heelDegrees });
}
