// hud.js — assembles the top HUD for the sailing and battle shots.
import { drawTitlePanel, drawStatsPanel } from './panels.js';

export function drawHud(ctx, marks, state) {
  drawTitlePanel(ctx, marks, state);
  drawStatsPanel(ctx, marks, state);
}
