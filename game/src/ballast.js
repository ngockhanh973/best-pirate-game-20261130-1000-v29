// ballast.js — the live ballast pill in the footer.
// ONE state only: tonnes, heel and percent always agree with the shot's state.
// Shot 1/2: 44t / 120t, HEEL 14 deg, 37%. Shot 3/4: 60t / 120t, HEEL 9 deg, 50%.
import { TOKENS, FONTS } from './tokens.js';
import { drawLabel, measureLabel, recordBox, roundRectPath } from './labels.js';

export function drawBallastPill(ctx, marks, x, y, w, h, tonnes, heelDegrees, percent) {
  roundRectPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = TOKENS.cream;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.pillBorder;
  ctx.stroke();
  const text = `BALLAST ${tonnes}t / 120t · HEEL ${heelDegrees}°`;
  const textSize = 16;
  const textX = x + 22;
  const textWidth = drawLabel(ctx, marks, text, textX, y + h / 2 + textSize * 0.28, textSize, TOKENS.ink, 'left', 'bold', FONTS.micro);
  // Fill bar sits 21px clear of the text; percent sits at the pill's right end.
  const barX = textX + textWidth + 21;
  const barW = 110;
  const barY = y + h / 2 - 7;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(barX, barY, barW, 14);
  ctx.lineWidth = 1;
  ctx.strokeStyle = TOKENS.ink;
  ctx.strokeRect(barX, barY, barW, 14);
  ctx.fillStyle = '#D9A94F';
  ctx.fillRect(barX, barY, Math.round((barW * percent) / 100), 14);
  const pctText = `${percent}%`;
  const pctWidth = measureLabel(ctx, pctText, 16, 'bold', FONTS.micro);
  drawLabel(ctx, marks, pctText, x + w - 16 - pctWidth, y + h / 2 + 16 * 0.28, 16, TOKENS.ink, 'left', 'bold', FONTS.micro);
  recordBox(marks, 'ballast', 'ballast pill', x, y, w, h, {
    tonnes, heel: heelDegrees, percent,
    textEnd: Math.round(textX + textWidth),
    barX: Math.round(barX),
    textToBarGap: 21,
  });
}
