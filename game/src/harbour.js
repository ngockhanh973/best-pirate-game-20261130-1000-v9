// harbour.js — the port decision at Copperlaw Reach: pick 1 of 3.
// The cacao card is picked (gold ✓ badge, brass border) and the ballast
// gauge shows the heel the pick would buy: 14° -> 20°.
// Geometry that matters: the ENEMY pill sits well above the CREW card
// (pill bottom 178, card top 210), and both background isles sit whole
// inside the frame, flanking the ballast panel.
import { PICKS } from './passage.js';
import { drawSky, drawSea, drawSun, drawIsle, BRASS, CINDER, SAILCLOTH, INK, DISPLAY, DATA } from './tidewater.js';
import { drawBrig } from './brigantine.js';
import { drawRaider } from './raider.js';
import { panelBox, pill, drawFooter } from './status.js';

export const PORT_LAYOUT = {
  cards: [
    { x: 120, y: 220, w: 300, h: 340 },
    { x: 490, y: 220, w: 300, h: 340 },
    { x: 860, y: 220, w: 300, h: 340 },
  ],
  ballast: { x: 385, y: 576, w: 510, h: 62 },
  sailOn: { x: 540, y: 656, w: 200, h: 50 },
  enemyPill: { cx: 1095, cy: 190 },
  isles: [
    { x: 150, y: 598, rx: 85, ry: 22 },
    { x: 1130, y: 598, rx: 85, ry: 22 },
  ],
};

function drawPickCard(ctx, card, pick, picked) {
  ctx.save();
  panelBox(ctx, card.x, card.y, card.w, card.h);
  if (picked) {
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 5;
    ctx.strokeRect(card.x - 4, card.y - 4, card.w + 8, card.h + 8);
  }
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 30px ' + DISPLAY;
  ctx.fillText(pick.name, card.x + card.w / 2, card.y + 58);
  ctx.fillStyle = CINDER;
  ctx.font = 'bold 26px ' + DATA;
  ctx.fillText(pick.gain, card.x + card.w / 2, card.y + 102);
  ctx.fillStyle = INK;
  ctx.font = 'bold 30px ' + DATA;
  ctx.fillText('-' + pick.cost + 'g', card.x + card.w / 2, card.y + 148);
  ctx.font = '20px ' + DATA;
  pick.lines.forEach((line, i) => {
    ctx.fillText(line, card.x + card.w / 2, card.y + 198 + i * 34);
  });
  ctx.fillStyle = '#6b4a26';
  ctx.font = 'italic 16px ' + DATA;
  ctx.fillText(pick.foot, card.x + card.w / 2, card.y + 312);
  ctx.restore();
  if (picked) {
    pill(ctx, null, '', card.x + card.w / 2, card.y - 2, '✓ PICKED', {
      fill: BRASS,
      color: INK,
      size: 18,
      h: 30,
      padX: 12,
    });
  }
}

export function drawPort(ctx, st, marks) {
  drawSky(ctx, 1280);
  drawSea(ctx, 1280, 800, 7);
  drawSun(ctx, 255, 56, 34);
  // Title and the pick line.
  ctx.save();
  ctx.fillStyle = SAILCLOTH;
  ctx.textAlign = 'center';
  ctx.font = 'bold 44px ' + DISPLAY;
  ctx.fillText('COPPERLAW REACH', 640, 74);
  ctx.fillStyle = 'rgba(242,231,206,0.9)';
  ctx.font = 'italic 20px ' + DISPLAY;
  ctx.fillText('Cheap cacao here — load deep, sell far.', 640, 106);
  ctx.fillStyle = BRASS;
  ctx.font = 'bold 28px ' + DATA;
  ctx.fillText('PICK 1 OF 3 — GOLD ' + st.gold.toLocaleString('en-US'), 640, 152);
  ctx.restore();
  // The sloop on the horizon, top right: name, then the pill, then air.
  // She sits low enough that her black sail reads against the sea, not
  // the dusk band, and the pill clears the CREW card top by 16 px.
  drawRaider(ctx, 1150, 135, 0.34);
  ctx.save();
  ctx.fillStyle = SAILCLOTH;
  ctx.font = 'bold 20px ' + DATA;
  ctx.textAlign = 'center';
  ctx.fillText('CRIMSON SLOOP', 1150, 172);
  ctx.restore();
  pill(ctx, marks, 'pillEnemy', PORT_LAYOUT.enemyPill.cx, PORT_LAYOUT.enemyPill.cy, 'ENEMY 4.5 nm', {
    size: 18,
    h: 28,
  });
  // The three cards; the picked one carries the gold badge.
  PORT_LAYOUT.cards.forEach((card, i) => {
    drawPickCard(ctx, card, PICKS[i], st.picked === i);
    if (i === 2) marks.crewCard = { x0: card.x, y0: card.y, x1: card.x + card.w, y1: card.y + card.h };
  });
  // Background isles, whole inside the frame, flanking the ballast panel.
  marks.isles = [];
  for (const isle of PORT_LAYOUT.isles) {
    marks.isles.push(drawIsle(ctx, isle.x, isle.y, isle.rx, isle.ry, ''));
  }
  // Ballast gauge: what the picked cacao would do to the heel.
  const b = PORT_LAYOUT.ballast;
  panelBox(ctx, b.x, b.y, b.w, b.h);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px ' + DATA;
  ctx.fillText('BALLAST 14° → 20°', 640, b.y + 28);
  ctx.font = '18px ' + DATA;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, b.y + 52);
  ctx.restore();
  // Sail on.
  const s = PORT_LAYOUT.sailOn;
  panelBox(ctx, s.x, s.y, s.w, s.h);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.font = 'bold 26px ' + DISPLAY;
  ctx.fillText('SAIL ON', 640, s.y + 35);
  ctx.restore();
  // The brig at anchor, bottom left, with her name under her.
  drawBrig(ctx, 190, 700, 8, 0.62);
  ctx.save();
  ctx.fillStyle = SAILCLOTH;
  ctx.font = 'bold 20px ' + DISPLAY;
  ctx.textAlign = 'center';
  ctx.fillText('BRINE MERIDIAN', 190, 758);
  ctx.restore();
  marks.footer = drawFooter(ctx);
  // Gold frame, same on every shot.
  ctx.save();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 1272, 792);
  ctx.strokeStyle = 'rgba(233,180,76,0.6)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(9, 9, 1262, 782);
  ctx.restore();
}
