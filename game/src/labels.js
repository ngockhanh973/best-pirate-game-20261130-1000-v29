// labels.js — text, pill and panel primitives.
// Every label records its box into marks so gaps can be measured, never guessed.
import { TOKENS, FONTS } from './tokens.js';

export function fontString(size, weight, family) {
  return `${weight ? `${weight} ` : ''}${size}px ${family || FONTS.body}`;
}

export function measureLabel(ctx, text, size, weight, family) {
  ctx.font = fontString(size, weight, family);
  return ctx.measureText(text).width;
}

// Draw text; x, y is the baseline anchor. Returns the drawn width.
export function drawLabel(ctx, marks, text, x, y, size, color, align, weight, family) {
  const chosenAlign = align || 'left';
  const chosenFamily = family || FONTS.body;
  ctx.font = fontString(size, weight, chosenFamily);
  ctx.fillStyle = color;
  ctx.textAlign = chosenAlign;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
  const width = ctx.measureText(text).width;
  const height = Math.round(size * 0.8);
  const left = chosenAlign === 'center' ? x - width / 2 : chosenAlign === 'right' ? x - width : x;
  marks.push({ kind: 'label', text, x: Math.round(left), y: Math.round(y - height), w: Math.round(width), h: height });
  return width;
}

export function recordBox(marks, kind, label, x, y, w, h, extra) {
  const box = { kind, label, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
  if (extra) Object.assign(box, extra);
  marks.push(box);
  return box;
}

export function roundRectPath(ctx, x, y, w, h, radius) {
  const cornerRadius = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + cornerRadius, y);
  ctx.arcTo(x + w, y, x + w, y + h, cornerRadius);
  ctx.arcTo(x + w, y + h, x, y + h, cornerRadius);
  ctx.arcTo(x, y + h, x, y, cornerRadius);
  ctx.arcTo(x, y, x + w, y, cornerRadius);
  ctx.closePath();
}

export function drawPanel(ctx, x, y, w, h, fill) {
  roundRectPath(ctx, x, y, w, h, 10);
  ctx.fillStyle = fill || TOKENS.cream;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = TOKENS.panelBorder;
  ctx.stroke();
}

// Cream pill with centred text; records both the pill and the label box.
export function drawPill(ctx, marks, text, x, y, w, h, size, fill, color) {
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill || TOKENS.cream;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.pillBorder;
  ctx.stroke();
  drawLabel(ctx, marks, text, x + w / 2, y + h / 2 + (size || 17) * 0.28, size || 17, color || TOKENS.ink, 'center', 'bold', FONTS.micro);
  recordBox(marks, 'pill', text, x, y, w, h);
}

export function drawDarkPanel(ctx, x, y, w, h) {
  roundRectPath(ctx, x, y, w, h, 6);
  ctx.fillStyle = TOKENS.chartBg;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.danger;
  ctx.stroke();
}
