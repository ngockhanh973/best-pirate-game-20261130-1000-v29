// ship.js — the player's ship: three big cream sails, no jib, wooden hull.
// The whole group rotates by the heel angle, so sails and deck lean together.
import { TOKENS } from './tokens.js';
import { recordBox } from './labels.js';

// Sails are trapezoids: [mastOffsetX, topWidth, bottomWidth, height].
const SAIL_SHAPES = [
  { mast: -120, top: 62, bottom: 88, height: 150 },
  { mast: 0, top: 66, bottom: 92, height: 165 },
  { mast: 120, top: 58, bottom: 82, height: 138 },
];

export function drawShip(ctx, marks, centreX, centreY, heelDegrees, scale) {
  const heelRadians = (heelDegrees * Math.PI) / 180;
  ctx.save();
  ctx.translate(centreX, centreY);
  ctx.rotate(heelRadians);
  ctx.scale(scale, scale);
  // Masts + sails, stern to bow.
  for (const sail of SAIL_SHAPES) {
    const mastTop = -52 - sail.height;
    ctx.strokeStyle = TOKENS.hullDark;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sail.mast, -40);
    ctx.lineTo(sail.mast, mastTop - 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sail.mast - sail.top / 2, mastTop);
    ctx.lineTo(sail.mast + sail.top / 2, mastTop);
    ctx.lineTo(sail.mast + sail.bottom / 2, -52);
    ctx.lineTo(sail.mast - sail.bottom / 2, -52);
    ctx.closePath();
    ctx.fillStyle = TOKENS.sail;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = TOKENS.sailShade;
    ctx.stroke();
    // Shade stripe down the sail's lee edge.
    ctx.beginPath();
    ctx.moveTo(sail.mast + sail.top / 2 - 8, mastTop);
    ctx.lineTo(sail.mast + sail.bottom / 2 - 8, -52);
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(217, 198, 154, 0.8)';
    ctx.stroke();
  }
  // Red pennant just above the middle sail.
  ctx.beginPath();
  ctx.moveTo(0, -222);
  ctx.lineTo(24, -214);
  ctx.lineTo(0, -206);
  ctx.closePath();
  ctx.fillStyle = TOKENS.rustDeep;
  ctx.fill();
  // Hull: long rounded hull, deck line, six gold portholes.
  ctx.beginPath();
  ctx.moveTo(-190, -52);
  ctx.quadraticCurveTo(-196, 6, -168, 18);
  ctx.lineTo(168, 18);
  ctx.quadraticCurveTo(196, 6, 190, -52);
  ctx.lineTo(178, -58);
  ctx.lineTo(-178, -58);
  ctx.closePath();
  ctx.fillStyle = TOKENS.hullWood;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.hullDark;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-182, -46);
  ctx.lineTo(182, -46);
  ctx.lineWidth = 4;
  ctx.strokeStyle = TOKENS.hullDark;
  ctx.stroke();
  ctx.fillStyle = '#D9A94F';
  for (const portholeX of [-140, -84, -28, 28, 84, 140]) {
    ctx.beginPath();
    ctx.arc(portholeX, -16, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Topmost sail cloth after the heel rotation decides the sail-top line.
  const heelCos = Math.cos(heelRadians);
  const heelSin = Math.sin(heelRadians);
  const sailTops = SAIL_SHAPES.map((sail) => {
    const topY = -52 - sail.height;
    return centreY + (sail.mast * heelSin + topY * heelCos) * scale;
  });
  const tallestTop = Math.min(...sailTops);
  const bowTipX = centreX + (190 * heelCos - 18 * heelSin) * scale;
  const bowTipY = centreY + (190 * heelSin + 18 * heelCos) * scale;
  return recordBox(marks, 'ship', 'own ship', centreX - 196 * scale, tallestTop, 392 * scale, Math.round(centreY + 18 * scale - tallestTop), { heel: heelDegrees, sailTop: Math.round(tallestTop), bowX: Math.round(bowTipX), bowY: Math.round(bowTipY) });
}
