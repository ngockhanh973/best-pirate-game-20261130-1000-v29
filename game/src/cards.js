// cards.js — the port market: pick 1 of 3. Cacao is the pick that wins the
// voyage (heel 14 to 20, gold to 1,060); powder and crew are the other roads.
import { TOKENS, FONTS } from './tokens.js';
import { drawLabel, drawPanel, recordBox } from './labels.js';
import { drawEnemyPill, drawPickedBadge } from './pills.js';

const PICK_CARDS = [
  { key: 1, name: 'CACAO', bonus: '+12 crates', price: '−180g', lineA: 'HEEL 14° → 20°', lineB: 'SPEED 9.2 → 7.8 kn', lineC: 'GOLD → 1,060', press: 'Press 1 · ENTER to buy' },
  { key: 2, name: 'POWDER', bonus: '+8 kegs', price: '−140g', lineA: 'RELOAD 3.6s → 1.6s', lineB: 'HEEL 14° → 17°', lineC: 'AMMO FOR 8 VOLLEYS', press: 'Press 2 · ENTER to buy' },
  { key: 3, name: 'CREW', bonus: '+6 hands', price: '−200g', lineA: 'RELOAD 3.6s → 2.6s', lineB: 'SPEED 9.2 → 9.8 kn', lineC: 'WAGES +60g A VOYAGE', press: 'Press 3 · ENTER to buy' },
];
const CARD_X = [140, 495, 850];
const CARD_Y = 190;
const CARD_W = 290;
const CARD_H = 355;

export function drawPickCards(ctx, marks, state) {
  drawLabel(ctx, marks, 'COPPERLAW REACH', 640, 72, 46, TOKENS.cream, 'center', 'bold');
  drawLabel(ctx, marks, 'Cheap cacao — load deep, sell far.', 640, 135, 20, TOKENS.cream, 'center', '', 'Georgia, "Times New Roman", serif');
  drawLabel(ctx, marks, `PICK 1 OF 3 — GOLD ${state.gold.toLocaleString('en-US')}`, 640, 163, 24, '#E8B34B', 'center', 'bold');
  drawEnemyPill(ctx, marks, 870, 128, 200, 32, 'ENEMY 4.5 nm');
  PICK_CARDS.forEach((card, cardIndex) => {
    const cardX = CARD_X[cardIndex];
    drawPanel(ctx, cardX, CARD_Y, CARD_W, CARD_H);
    drawLabel(ctx, marks, card.name, cardX + CARD_W / 2, CARD_Y + 58, 30, TOKENS.ink, 'center', 'bold');
    drawLabel(ctx, marks, card.bonus, cardX + CARD_W / 2, CARD_Y + 92, 16, TOKENS.rustDeep, 'center', '', 'Georgia, "Times New Roman", serif');
    drawLabel(ctx, marks, card.price, cardX + CARD_W / 2, CARD_Y + 160, 44, TOKENS.ink, 'center', 'bold');
    ctx.beginPath();
    ctx.moveTo(cardX + 40, CARD_Y + 195);
    ctx.lineTo(cardX + CARD_W - 40, CARD_Y + 195);
    ctx.lineWidth = 1;
    ctx.strokeStyle = TOKENS.inkSoft;
    ctx.stroke();
    drawLabel(ctx, marks, card.lineA, cardX + CARD_W / 2, CARD_Y + 240, 15, TOKENS.ink, 'center', 'bold', FONTS.micro);
    drawLabel(ctx, marks, card.lineB, cardX + CARD_W / 2, CARD_Y + 268, 15, TOKENS.ink, 'center', 'bold', FONTS.micro);
    drawLabel(ctx, marks, card.lineC, cardX + CARD_W / 2, CARD_Y + 296, 15, TOKENS.ink, 'center', 'bold', FONTS.micro);
    drawLabel(ctx, marks, card.press, cardX + CARD_W / 2, CARD_Y + 330, 14, TOKENS.ink, 'center', '', 'Georgia, "Times New Roman", serif');
    recordBox(marks, 'card', `${card.name} card`, cardX, CARD_Y, CARD_W, CARD_H, { key: card.key });
    if (state.picked === card.key) drawPickedBadge(ctx, marks, cardX + CARD_W / 2 - 60, CARD_Y - 12);
  });
}
