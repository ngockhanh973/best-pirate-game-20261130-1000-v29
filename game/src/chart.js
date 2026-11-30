// chart.js — the chart of the six ports. The route runs Copperlaw to Marrow
// to Gullrest to Saltpire, and Copperlaw to Wreckbell to Blacktide: all six
// ports sit on the route, labels kept clear of the line and of each other.
import { TOKENS, FONTS } from './tokens.js';
import { drawLabel, drawDarkPanel, recordBox } from './labels.js';

const ROUTE_TOP = [
  { name: 'COPPERLAW', x: 30, y: 150, labelBelow: true },
  { name: 'MARROW', x: 80, y: 105, labelAbove: true },
  { name: 'GULLREST', x: 160, y: 62, labelAbove: true },
  { name: 'SALTPIRE', x: 400, y: 62, labelAbove: true },
];
const ROUTE_BOTTOM = [
  { name: 'WRECKBELL', x: 265, y: 150, labelBelow: true },
  { name: 'BLACKTIDE', x: 400, y: 150, labelBelow: true },
];

export function drawChart(ctx, marks, boxX, boxY, boxW, boxH) {
  const scaleX = boxW / 426;
  const scaleY = boxH / 195;
  drawDarkPanel(ctx, boxX, boxY, boxW, boxH);
  drawLabel(ctx, marks, 'CHART — 6 PORTS', boxX + 16, boxY + 30, 20, TOKENS.chartLine, 'left', 'bold');
  const point = (port) => ({ x: boxX + port.x * scaleX, y: boxY + port.y * scaleY });
  const topPoints = ROUTE_TOP.map(point);
  const bottomPoints = [point(ROUTE_TOP[0]), point(ROUTE_BOTTOM[0]), point(ROUTE_BOTTOM[1])];
  ctx.beginPath();
  ctx.moveTo(topPoints[0].x, topPoints[0].y);
  for (const routePoint of topPoints.slice(1)) ctx.lineTo(routePoint.x, routePoint.y);
  ctx.moveTo(bottomPoints[0].x, bottomPoints[0].y);
  for (const routePoint of bottomPoints.slice(1)) ctx.lineTo(routePoint.x, routePoint.y);
  ctx.lineWidth = 3;
  ctx.strokeStyle = TOKENS.chartLine;
  ctx.stroke();
  const allPorts = [...ROUTE_TOP, ...ROUTE_BOTTOM];
  allPorts.forEach((port, portIndex) => {
    const portPoint = point(port);
    const isLast = port.name === 'SALTPIRE';
    ctx.beginPath();
    ctx.arc(portPoint.x, portPoint.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = isLast ? '#FFFFFF' : TOKENS.chartLine;
    ctx.fill();
    const labelY = port.labelAbove ? portPoint.y - 12 : portPoint.y + 24;
    const isRightEdge = port.name === 'SALTPIRE' || port.name === 'BLACKTIDE';
    if (portIndex === 0) {
      drawLabel(ctx, marks, port.name, portPoint.x - 8, labelY, 13, '#FFFFFF', 'left', 'bold', FONTS.micro);
    } else if (isRightEdge) {
      drawLabel(ctx, marks, port.name, boxX + boxW - 10, labelY, 13, '#FFFFFF', 'right', 'bold', FONTS.micro);
    } else {
      drawLabel(ctx, marks, port.name, portPoint.x, labelY, 13, '#FFFFFF', 'center', 'bold', FONTS.micro);
    }
  });
  recordBox(marks, 'chart', 'chart of six ports', boxX, boxY, boxW, boxH, {
    ports: allPorts.map((port) => port.name),
    route: ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'],
  });
}
