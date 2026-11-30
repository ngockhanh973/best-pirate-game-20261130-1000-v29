// tally.js — the voyage tally: chart, heel + wind mini-charts, the ledger,
// and the next voyage's three roads. Every figure is the voyage's own canon.
import { TOKENS, FONTS } from './tokens.js';
import { drawLabel, drawPanel, drawPill, recordBox } from './labels.js';
import { drawChart } from './chart.js';

const LEDGER_ROWS = [
  { label: 'START GOLD', value: '1,240' },
  { label: 'PORT: CACAO', value: '−180' },
  { label: 'PRIZE', value: '+1,400' },
  { label: 'CARGO SOLD 18 crates', value: '+640' },
  { label: 'CREW WAGES 24 hands', value: '−240' },
];
const NEXT_ROADS = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];

function drawMiniChart(ctx, marks, x, y, w, h, label, labelColor, values, lowValue, highValue) {
  drawPanel(ctx, x, y, w, h, TOKENS.cream);
  drawLabel(ctx, marks, label, x + 10, y + 18, 13, labelColor, 'left', 'bold', FONTS.micro);
  const plotW = w - 24;
  const plotTop = y + 26;
  const plotH = h - 34;
  const chartPoint = (valueIndex, value) => ({
    x: x + 12 + (plotW * valueIndex) / (values.length - 1),
    y: plotTop + plotH - ((value - lowValue) / (highValue - lowValue)) * plotH,
  });
  ctx.beginPath();
  values.forEach((value, valueIndex) => {
    const chartPt = chartPoint(valueIndex, value);
    if (valueIndex === 0) ctx.moveTo(chartPt.x, chartPt.y);
    else ctx.lineTo(chartPt.x, chartPt.y);
  });
  ctx.lineWidth = 2;
  ctx.strokeStyle = labelColor;
  ctx.stroke();
  values.forEach((value, valueIndex) => {
    const chartPt = chartPoint(valueIndex, value);
    ctx.beginPath();
    ctx.arc(chartPt.x, chartPt.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = labelColor;
    ctx.fill();
    drawLabel(ctx, marks, String(value), chartPt.x, chartPt.y - 8, 12, TOKENS.ink, 'center', 'bold', FONTS.micro);
  });
}

export function drawTally(ctx, marks, state) {
  drawPanel(ctx, 90, 48, 1100, 650);
  drawLabel(ctx, marks, 'THE TALLY', 640, 100, 52, TOKENS.ink, 'center', 'bold');
  drawLabel(ctx, marks, 'GOLD 2,860', 640, 148, 36, '#8A6A1F', 'center', 'bold');
  drawPill(ctx, marks, '★ NEW BEST', 575, 160, 130, 30, 14);
  drawLabel(ctx, marks, 'THE VOYAGE', 130, 218, 20, TOKENS.ink, 'left', 'bold');
  drawChart(ctx, marks, 130, 228, 460, 190);
  drawLabel(ctx, marks, 'Copperlaw Reach → Gullrest → Saltpire', 130, 442, 16, TOKENS.ink, 'left', '', 'Georgia, "Times New Roman", serif');
  drawMiniChart(ctx, marks, 130, 458, 220, 78, 'HEEL °', TOKENS.danger, [14, 20, 9], 9, 20);
  drawMiniChart(ctx, marks, 365, 458, 220, 78, 'WIND kt', TOKENS.teal, [14, 14, 18], 14, 18);
  drawLabel(ctx, marks, 'PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 130, 572, 19, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, 'LEDGER', 655, 218, 20, TOKENS.ink, 'left', 'bold');
  LEDGER_ROWS.forEach((row, rowIndex) => {
    const rowY = 252 + rowIndex * 40;
    drawLabel(ctx, marks, row.label, 655, rowY, 20, TOKENS.ink, 'left', 'bold');
    drawLabel(ctx, marks, row.value, 1120, rowY, 20, TOKENS.ink, 'right', 'bold');
  });
  ctx.beginPath();
  ctx.moveTo(655, 432);
  ctx.lineTo(1120, 432);
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.ink;
  ctx.stroke();
  drawLabel(ctx, marks, 'FINAL GOLD', 655, 472, 22, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, '2,860', 1120, 472, 22, TOKENS.ink, 'right', 'bold');
  drawLabel(ctx, marks, 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 655, 512, 16, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, 'NEXT VOYAGE — PICK 1 OF 3', 655, 552, 18, TOKENS.ink, 'left', 'bold');
  NEXT_ROADS.forEach((road, roadIndex) => {
    drawLabel(ctx, marks, road, 655, 580 + roadIndex * 28, 17, TOKENS.ink, 'left', 'bold');
  });
  recordBox(marks, 'tally', 'tally panel', 90, 48, 1100, 650);
}
