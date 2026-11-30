// compass.js — brass compass; the needle points at the wind's quarter.
// NW is up-left (-135 deg), W is left (-180 deg). Letters sit outside the ring.
import { TOKENS, FONTS } from './tokens.js';
import { drawLabel, recordBox } from './labels.js';

export function drawCompass(ctx, marks, centreX, centreY, needleDegrees) {
  const radius = 62;
  ctx.beginPath();
  ctx.arc(centreX, centreY, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#2A1A10';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#C98A3A';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(centreX, centreY, radius - 8, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(201, 138, 58, 0.6)';
  ctx.stroke();
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = (tick * Math.PI) / 6;
    const inner = tick % 3 === 0 ? radius - 16 : radius - 11;
    ctx.beginPath();
    ctx.moveTo(centreX + Math.cos(angle) * inner, centreY + Math.sin(angle) * inner);
    ctx.lineTo(centreX + Math.cos(angle) * (radius - 5), centreY + Math.sin(angle) * (radius - 5));
    ctx.lineWidth = tick % 3 === 0 ? 2 : 1;
    ctx.strokeStyle = '#F3E4C3';
    ctx.stroke();
  }
  // Needle: cream half points at the wind, gold half points away.
  const needleRadians = (needleDegrees * Math.PI) / 180;
  const tipX = centreX + Math.cos(needleRadians) * 44;
  const tipY = centreY + Math.sin(needleRadians) * 44;
  const tailX = centreX - Math.cos(needleRadians) * 30;
  const tailY = centreY - Math.sin(needleRadians) * 30;
  const sideX = Math.cos(needleRadians + Math.PI / 2) * 8;
  const sideY = Math.sin(needleRadians + Math.PI / 2) * 8;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(centreX + sideX, centreY + sideY);
  ctx.lineTo(centreX - sideX, centreY - sideY);
  ctx.closePath();
  ctx.fillStyle = TOKENS.sunFace;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(centreX + sideX, centreY + sideY);
  ctx.lineTo(centreX - sideX, centreY - sideY);
  ctx.closePath();
  ctx.fillStyle = '#D9A94F';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(centreX, centreY, 5, 0, Math.PI * 2);
  ctx.fillStyle = TOKENS.rustDeep;
  ctx.fill();
  drawLabel(ctx, marks, 'N', centreX, centreY - radius - 8, 17, TOKENS.cream, 'center', 'bold', FONTS.micro);
  drawLabel(ctx, marks, 'E', centreX + radius + 14, centreY + 6, 17, TOKENS.cream, 'center', 'bold', FONTS.micro);
  drawLabel(ctx, marks, 'S', centreX, centreY + radius + 24, 17, TOKENS.cream, 'center', 'bold', FONTS.micro);
  drawLabel(ctx, marks, 'W', centreX - radius - 14, centreY + 6, 17, TOKENS.cream, 'center', 'bold', FONTS.micro);
  recordBox(marks, 'compass', 'compass', centreX - radius, centreY - radius, radius * 2, radius * 2, { needleDegrees, tipX: Math.round(tipX), tipY: Math.round(tipY) });
}
