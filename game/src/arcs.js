// arcs.js — cannon arcs on the water.
// BEFORE (red, dashed, high): the ranging shot that misses.
// AFTER (gold, solid, low): the levelled shot that strikes the rings' centre.
// The gold arc is one smooth quadratic: a near-vertical rise to an apex
// ~42px above the rings' centre, then a gentle run down to the centre —
// long, but never high.
import { TOKENS } from './tokens.js';
import { RINGS_CENTRE } from './rings.js';
import { recordBox } from './labels.js';

function quadPoint(start, control, end, t) {
  const weightStart = (1 - t) * (1 - t);
  const weightControl = 2 * (1 - t) * t;
  const weightEnd = t * t;
  return { x: weightStart * start.x + weightControl * control.x + weightEnd * end.x, y: weightStart * start.y + weightControl * control.y + weightEnd * end.y };
}

function sampleQuad(start, control, end, steps) {
  const points = [];
  for (let step = 0; step <= steps; step += 1) points.push(quadPoint(start, control, end, step / steps));
  return points;
}

function polyLength(points) {
  let total = 0;
  for (let idx = 1; idx < points.length; idx += 1) {
    total += Math.hypot(points[idx].x - points[idx - 1].x, points[idx].y - points[idx - 1].y);
  }
  return total;
}

export function drawMissArc(ctx, marks, bowX, bowY) {
  const start = { x: bowX, y: bowY };
  const control = { x: 450, y: 210 };
  const end = { x: 660, y: 158 };
  const points = sampleQuad(start, control, end, 40);
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (const point of points) ctx.lineTo(point.x, point.y);
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 4;
  ctx.strokeStyle = TOKENS.redArc;
  ctx.stroke();
  ctx.setLineDash([]);
  drawArcEnd(ctx, end.x, end.y);
  recordBox(marks, 'arc', 'red miss arc', 450, 158, 215, 310, { apexY: 158, endX: end.x, endY: end.y, points });
}

export function drawBattleArcs(ctx, marks, bowX, bowY) {
  // BEFORE arc: red dashed, ends at the X high above the rings.
  const redStart = { x: bowX, y: bowY };
  const redControl = { x: 495, y: 240 };
  const redEnd = { x: 675, y: 205 };
  const redPoints = sampleQuad(redStart, redControl, redEnd, 40);
  ctx.beginPath();
  ctx.moveTo(redPoints[0].x, redPoints[0].y);
  for (const point of redPoints) ctx.lineTo(point.x, point.y);
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 4;
  ctx.strokeStyle = TOKENS.redArc;
  ctx.stroke();
  ctx.setLineDash([]);
  drawArcEnd(ctx, redEnd.x, redEnd.y);
  recordBox(marks, 'arc', 'red before arc', 495, 205, 185, 265, { apexY: 205, endX: redEnd.x, endY: redEnd.y, points: redPoints });
  // AFTER arc: gold, ONE smooth quadratic — steep rise, gentle run to the
  // centre. Apex ~42px above the rings' centre, length ~298px.
  const goldStart = { x: bowX + 5, y: bowY + 3 };
  const goldControl = { x: 560, y: 230 };
  const goldEnd = { x: RINGS_CENTRE.x, y: RINGS_CENTRE.y };
  const goldPoints = sampleQuad(goldStart, goldControl, goldEnd, 48);
  ctx.beginPath();
  ctx.moveTo(goldPoints[0].x, goldPoints[0].y);
  for (const point of goldPoints) ctx.lineTo(point.x, point.y);
  ctx.lineWidth = 5;
  ctx.strokeStyle = TOKENS.goldArc;
  ctx.stroke();
  const apexY = Math.min(...goldPoints.map((point) => point.y));
  recordBox(marks, 'arc', 'gold after arc', 515, apexY, 160, 470 - apexY, {
    apexY: Math.round(apexY),
    apexAboveCentre: Math.round(RINGS_CENTRE.y - apexY),
    length: Math.round(polyLength(goldPoints)),
    thickness: 5,
    points: goldPoints,
  });
}

function drawArcEnd(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#F3E4C3';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.danger;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 5);
  ctx.lineTo(x + 5, y + 5);
  ctx.moveTo(x + 5, y - 5);
  ctx.lineTo(x - 5, y + 5);
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.danger;
  ctx.stroke();
}
