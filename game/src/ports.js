// ports.js — the six ports and their sea labels. Labels sit straight on the
// sea: no grey streak, no backing chip behind any port name.
import { TOKENS } from './tokens.js';
import { drawLabel } from './labels.js';

export const PORT_NAMES = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'];

export function drawPortLabels(ctx, marks) {
  drawLabel(ctx, marks, 'MARROW CAY', 40, 198, 17, TOKENS.cream, 'left', 'bold');
  drawLabel(ctx, marks, 'GULLREST', 505, 124, 16, TOKENS.cream, 'center', 'bold');
  drawLabel(ctx, marks, 'COPPERLAW REACH', 15, 538, 17, TOKENS.cream, 'left', 'bold');
  drawLabel(ctx, marks, 'COPPER MERIDIAN', 225, 548, 17, TOKENS.cream, 'left', 'bold');
  drawLabel(ctx, marks, 'WRECKBELL SOUND', 235, 658, 17, TOKENS.cream, 'left', 'bold');
}
