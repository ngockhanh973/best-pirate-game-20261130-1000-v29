// footer.js — the footer strip on every shot: key hints, the identity pill
// and the live ballast pill. The ballast pill always shows the shot's own
// state — never a mix of two moments.
import { TOKENS, FONTS, IDENTITY } from './tokens.js';
import { drawLabel, drawPill } from './labels.js';
import { drawBallastPill } from './ballast.js';

export function drawFooter(ctx, marks, state) {
  drawLabel(ctx, marks, 'WASD HELM · SPACE FIRE · C DUMP', 24, 728, 14, TOKENS.cream, 'left', 'bold', FONTS.micro);
  drawPill(ctx, marks, `CHART OF THE SIX PORTS — ${IDENTITY}`, 24, 738, 330, 40, 15);
  drawBallastPill(ctx, marks, 370, 738, 470, 40, state.ballastTonnes, state.heel, state.ballastPct);
}
