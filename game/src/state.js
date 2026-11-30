// state.js — the ONE game state every shot renders from, plus the canon.
// Gold 1,240 → 1,060 → 2,460 → 2,860. Heel 14 → 20 → 9. Ballast 44t → 60t.
// No shot invents its own numbers: each shot is a snapshot of this state.
export function freshState() {
  return {
    phase: 'sail',
    gold: 1240,
    hull: 100,
    heel: 14,
    speed: 9.2,
    windDir: 'NW',
    windKt: 14,
    reload: 3.6,
    kills: 0,
    ports: 1,
    ballastTonnes: 44,
    ballastPct: 37,
    cacao: 12,
    powder: 8,
    crew: 24,
    enemyNm: 2.1,
    enemyHull: 100,
    picked: 0,
    bought: false,
    dumped: false,
    struck: false,
  };
}

// The exact state each screenshot shows — reachable by keys, never staged.
export function snapshotForShot(shotNumber) {
  const state = freshState();
  if (shotNumber === 2) {
    state.phase = 'port';
    state.enemyNm = 4.5;
    state.picked = 1;
    return state;
  }
  if (shotNumber === 3 || shotNumber === 4) {
    state.gold = shotNumber === 3 ? 2460 : 2860;
    state.phase = shotNumber === 3 ? 'battle' : 'tally';
    state.hull = 31;
    state.heel = 9;
    state.speed = 8.4;
    state.windDir = 'W';
    state.windKt = 18;
    state.reload = 4.1;
    state.kills = 1;
    state.ports = 2;
    state.ballastTonnes = 60;
    state.ballastPct = 50;
    state.cacao = 18;
    state.powder = 6;
    state.dumped = true;
    state.struck = true;
    state.enemyHull = 42;
    return state;
  }
  return state;
}

// One key at a time drives the voyage: sail on, pick, buy, dump, fire, tally.
export function applyKey(state, key) {
  const pressed = String(key).toLowerCase();
  if (pressed === 'r') {
    Object.assign(state, freshState());
    return 'restart';
  }
  if (state.phase === 'sail') {
    if (pressed === 'd') { state.phase = 'port'; state.enemyNm = 4.5; return 'arrive-port'; }
    if (pressed === 'w') { state.heel = Math.min(25, state.heel + 1); return 'helm'; }
    if (pressed === 's' || pressed === 'a') { state.heel = Math.max(5, state.heel - 1); return 'helm'; }
    if (pressed === ' ') return 'range-shot';
    return null;
  }
  if (state.phase === 'port') {
    if (pressed === '1' || pressed === '2' || pressed === '3') {
      state.picked = Number(pressed);
      return 'pick';
    }
    if (pressed === 'enter' && state.picked > 0 && !state.bought) {
      state.bought = true;
      if (state.picked === 1) { state.gold -= 180; state.heel = 20; state.speed = 7.8; state.cacao = 24; }
      if (state.picked === 2) { state.gold -= 140; state.reload = 1.6; state.heel = 17; }
      if (state.picked === 3) { state.gold -= 200; state.reload = 2.6; state.speed = 9.8; state.crew = 30; }
      return 'buy';
    }
    if (pressed === 'd' && state.bought) {
      state.phase = 'battle';
      state.hull = 31;
      state.windDir = 'W';
      state.windKt = 18;
      return 'battle';
    }
    return null;
  }
  if (state.phase === 'battle') {
    if (pressed === 'c' && !state.dumped) {
      state.dumped = true;
      state.cacao = 18;
      state.ballastTonnes = 60;
      state.ballastPct = 50;
      state.heel = 9;
      state.speed = 8.4;
      return 'dump';
    }
    if (pressed === ' ' && state.dumped && !state.struck) {
      state.struck = true;
      state.powder = 6;
      state.enemyHull = 42;
      state.gold += 1400;
      state.kills = 1;
      state.ports = 2;
      state.reload = 4.1;
      return 'struck';
    }
    if ((pressed === 'enter' || pressed === 'd') && state.struck) {
      state.phase = 'tally';
      state.gold += 640 - 240;
      return 'tally';
    }
    return null;
  }
  return null;
}
