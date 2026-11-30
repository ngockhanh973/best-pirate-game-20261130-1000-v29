// panels.js — the two top HUD panels: ship + gold + hull (left), heel + speed
// + wind (right). One state in, one state out: no panel ever disagrees.
import { TOKENS } from './tokens.js';
import { drawLabel, drawPanel, recordBox } from './labels.js';
import { SHIP_NAME } from './tokens.js';

export function drawTitlePanel(ctx, marks, state) {
  drawPanel(ctx, 24, 14, 430, 138);
  drawLabel(ctx, marks, SHIP_NAME, 44, 50, 28, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, `GOLD ${state.gold.toLocaleString('en-US')}`, 44, 88, 28, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, `HULL ${state.hull}%`, 44, 118, 14, TOKENS.ink, 'left', 'bold');
  const barX = 150;
  const barY = 106;
  const barW = 190;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(barX, barY, barW, 14);
  ctx.lineWidth = 1;
  ctx.strokeStyle = TOKENS.ink;
  ctx.strokeRect(barX, barY, barW, 14);
  ctx.fillStyle = state.hull > 50 ? TOKENS.teal : TOKENS.danger;
  ctx.fillRect(barX, barY, Math.round((barW * state.hull) / 100), 14);
  drawLabel(ctx, marks, `CREW ${state.crew} · CACAO ${state.cacao} · POWDER ${state.powder}`, 44, 140, 14, TOKENS.ink, 'left', 'bold');
  recordBox(marks, 'panel', 'title panel', 24, 14, 430, 138, { hullBarX: barX, hullBarW: barW });
}

export function drawStatsPanel(ctx, marks, state) {
  drawPanel(ctx, 830, 14, 426, 138);
  drawLabel(ctx, marks, `HEEL ${state.heel}°`, 850, 50, 28, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, `SPEED ${state.speed.toFixed(1)} kn`, 850, 88, 28, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, `WIND ${state.windDir} ${state.windKt} kt`, 850, 124, 28, TOKENS.ink, 'left', 'bold');
  drawLabel(ctx, marks, `Reload ${state.reload.toFixed(1)}s · Kills ${state.kills} · Ports ${state.ports}/6`, 850, 146, 14, TOKENS.ink, 'left', 'bold');
  recordBox(marks, 'panel', 'stats panel', 830, 14, 426, 138);
}
