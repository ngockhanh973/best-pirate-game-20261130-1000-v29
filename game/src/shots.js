// shots.js — THE shot file. All four shots are branches of this one draw,
// all from the same state object. No shot1..shot4 files exist anywhere.
import { TOKENS } from './tokens.js';
import { drawLabel, drawPill, recordBox, roundRectPath } from './labels.js';
import { drawSky } from './sky.js';
import { drawSun } from './sun.js';
import { drawSea } from './sea.js';
import { drawSeaIslands } from './islands.js';
import { drawPortLabels } from './ports.js';
import { drawWake, drawDamageMark } from './wake.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawRings } from './rings.js';
import { drawMissArc, drawBattleArcs } from './arcs.js';
import { drawCompass } from './compass.js';
import { drawChart } from './chart.js';
import { drawHud } from './hud.js';
import { drawFooter } from './footer.js';
import { drawEnemyPill, drawStruckPill, drawSailOnButton } from './pills.js';
import { drawPickCards } from './cards.js';
import { drawCrates } from './crates.js';
import { drawDumpBanner, drawBeforePill, drawAfterPill } from './banner.js';
import { drawTally } from './tally.js';

const SHIP_CENTRE = { x: 330, y: 440 };

function drawSailShot(ctx, marks, state) {
  drawSun(ctx, marks);
  drawHud(ctx, marks, state);
  drawPill(ctx, marks, 'ARC BENDS WITH HEEL — MISS', 180, 155, 300, 30, 15);
  drawSeaIslands(ctx, marks);
  drawPortLabels(ctx, marks);
  drawWake(ctx, marks);
  const shipBox = drawShip(ctx, marks, SHIP_CENTRE.x, SHIP_CENTRE.y, state.heel, 1);
  drawRings(ctx, marks);
  drawMissArc(ctx, marks, shipBox.bowX, shipBox.bowY);
  drawSloop(ctx, marks, 985, 248, state.heel, 1);
  drawLabel(ctx, marks, 'CRIMSON SLOOP', 860, 300, 17, TOKENS.cream, 'left', 'bold');
  drawCompass(ctx, marks, 1105, 415, -135);
  drawEnemyPill(ctx, marks, 575, 535, 190, 32, 'ENEMY 2.1 nm');
  drawChart(ctx, marks, 830, 505, 426, 195);
}

function drawPortShot(ctx, marks, state) {
  drawSun(ctx, marks, { x: 90, y: 55 });
  drawPickCards(ctx, marks, state);
  drawShip(ctx, marks, 195, 670, state.heel, 0.5);
  drawLabel(ctx, marks, 'COPPER MERIDIAN', 195, 706, 13, TOKENS.cream, 'center', 'bold');
  roundRectPath(ctx, 390, 632, 420, 54, 27);
  ctx.fillStyle = TOKENS.cream;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOKENS.pillBorder;
  ctx.stroke();
  drawLabel(ctx, marks, 'HEEL 14° → 20°', 600, 654, 18, TOKENS.ink, 'center', 'bold');
  drawLabel(ctx, marks, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 600, 676, 15, TOKENS.ink, 'center', 'bold');
  recordBox(marks, 'pill', 'hold now pill', 390, 632, 420, 54);
  drawSloop(ctx, marks, 985, 625, state.heel, 0.8);
  drawLabel(ctx, marks, 'CRIMSON SLOOP', 985, 672, 16, TOKENS.cream, 'center', 'bold');
  drawSailOnButton(ctx, marks, 925, 688, 120, 32);
}

function drawBattleShot(ctx, marks, state) {
  drawSun(ctx, marks);
  drawHud(ctx, marks, state);
  drawBeforePill(ctx, marks, 24, 172, 215, 30);
  drawDumpBanner(ctx, marks, 250, 165, 290, 44);
  drawSeaIslands(ctx, marks);
  drawPortLabels(ctx, marks);
  drawWake(ctx, marks);
  drawDamageMark(ctx, marks, '−69', 105, 350);
  const shipBox = drawShip(ctx, marks, SHIP_CENTRE.x, SHIP_CENTRE.y, state.heel, 1);
  drawRings(ctx, marks);
  drawBattleArcs(ctx, marks, shipBox.bowX, shipBox.bowY);
  drawLabel(ctx, marks, '−29', 455, 528, 17, TOKENS.danger, 'left', 'bold');
  drawSloop(ctx, marks, 985, 248, state.heel, 1);
  drawLabel(ctx, marks, 'CRIMSON SLOOP', 860, 300, 17, TOKENS.cream, 'left', 'bold');
  drawCompass(ctx, marks, 1105, 415, -180);
  drawEnemyPill(ctx, marks, 575, 535, 190, 32, 'ENEMY HULL 42%');
  drawAfterPill(ctx, marks, 195, 565, 330, 30);
  drawCrates(ctx, marks, 195, 600);
  drawPill(ctx, marks, '−29 ×2', 460, 680, 105, 28, 15);
  drawStruckPill(ctx, marks, 935, 738, 320, 40);
  drawChart(ctx, marks, 830, 505, 426, 195);
}

function drawTallyShot(ctx, marks, state) {
  drawSun(ctx, marks);
  drawTally(ctx, marks, state);
}

export function drawShot(ctx, state, marks) {
  marks.length = 0;
  drawSky(ctx);
  drawSea(ctx);
  if (state.phase === 'sail') drawSailShot(ctx, marks, state);
  else if (state.phase === 'port') drawPortShot(ctx, marks, state);
  else if (state.phase === 'battle') drawBattleShot(ctx, marks, state);
  else drawTallyShot(ctx, marks, state);
  drawFooter(ctx, marks, state);
  recordBox(marks, 'state', 'shot state', 0, 0, 0, 0, {
    phase: state.phase, gold: state.gold, hull: state.hull, heel: state.heel,
    speed: state.speed, windDir: state.windDir, windKt: state.windKt,
    reload: state.reload, kills: state.kills, ports: state.ports,
    ballastTonnes: state.ballastTonnes, ballastPct: state.ballastPct,
    cacao: state.cacao, powder: state.powder, crew: state.crew,
  });
}
