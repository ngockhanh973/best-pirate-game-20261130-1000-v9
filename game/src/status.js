// status.js — shared drawing helpers and the HUD: ship card, stat card,
// ballast bar, hint line, footer and the big callout banner.
// Pills size themselves from the text they hold (measureText), and every
// pill records its true box into the marks dict the measurer reads.
import { BRASS, CINDER, SAILCLOTH, INK, DISPLAY, DATA } from './tidewater.js';

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

// A parchment panel with a double rule: outer ink line, inner brass hairline.
export function panelBox(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = SAILCLOTH;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);
  ctx.restore();
}

// A pill centred on (cx, cy): dark or brass fill, bold text. Records its
// box into marks[key] when a marks dict and key are given.
export function pill(ctx, marks, key, cx, cy, text, opts) {
  const o = opts || {};
  const size = o.size || 20;
  const padX = o.padX || 18;
  const h = o.h || 36;
  ctx.save();
  ctx.font = 'bold ' + size + 'px ' + DATA;
  const w = Math.ceil(ctx.measureText(text).width) + padX * 2;
  const x0 = Math.round(cx - w / 2);
  const y0 = Math.round(cy - h / 2);
  ctx.fillStyle = o.fill || 'rgba(10,35,46,0.88)';
  rr(ctx, x0, y0, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = o.stroke || 'rgba(242,231,206,0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = o.color || SAILCLOTH;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
  const box = { x0, y0, x1: x0 + w, y1: y0 + h };
  if (marks && key) marks[key] = box;
  return box;
}

// Top-left ship card: name, gold, hull bar, crew/cargo/powder line.
export function drawShipCard(ctx, st) {
  panelBox(ctx, 24, 24, 376, 124);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 30px ' + DISPLAY;
  ctx.fillText('BRINE MERIDIAN', 40, 58);
  ctx.font = 'bold 24px ' + DATA;
  ctx.fillText('GOLD ' + st.gold.toLocaleString('en-US'), 40, 90);
  ctx.font = 'bold 22px ' + DATA;
  ctx.fillText('HULL ' + st.hull + '%', 40, 120);
  const barX = 172;
  const barW = 198;
  ctx.fillStyle = '#d8cdb2';
  ctx.fillRect(barX, 102, barW, 16);
  ctx.fillStyle = st.hull > 50 ? '#2e7d6b' : CINDER;
  ctx.fillRect(barX, 102, Math.round((barW * st.hull) / 100), 16);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(barX, 102, barW, 16);
  ctx.fillStyle = CINDER;
  ctx.font = 'bold 17px ' + DATA;
  ctx.fillText('CREW ' + st.crew + ' · CACAO ' + st.cacao + ' · POWDER ' + st.powder, 40, 142);
  ctx.restore();
}

// Top-right stat card: heel, speed, wind, reload/kills/ports.
export function drawStatCard(ctx, st) {
  panelBox(ctx, 880, 24, 376, 124);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 26px ' + DATA;
  ctx.fillText('HEEL ' + st.heel + '°', 898, 56);
  ctx.fillText('SPEED ' + st.speed.toFixed(1) + ' kn', 898, 88);
  ctx.fillText('WIND ' + st.windDir + ' ' + st.windKt + ' kt', 898, 120);
  ctx.fillStyle = '#6b4a26';
  ctx.font = '17px ' + DATA;
  ctx.fillText(
    'Reload ' + st.reloadMax.toFixed(1) + 's · Kills ' + st.kills + ' · Ports ' + st.ports + '/6',
    898,
    142,
  );
  ctx.restore();
}

// Bottom-centre ballast bar: tons over the 120t hold, plus the heel.
export function drawBallastBar(ctx, st) {
  const x = 430;
  const y = 736;
  const w = 442;
  panelBox(ctx, x, y, w, 36);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.font = 'bold 19px ' + DATA;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('BALLAST ' + st.ballast + 't / 120t · HEEL ' + st.heel + '°', x + 16, y + 18);
  ctx.fillStyle = CINDER;
  ctx.fillRect(x + 16, y + 30, Math.round(((w - 32) * st.ballast) / 120), 4);
  ctx.restore();
  return { x0: x, y0: y, x1: x + w, y1: y + 36 };
}

// Bottom-left key hint, kept clear of the ballast panel.
export function drawHint(ctx) {
  ctx.save();
  ctx.fillStyle = SAILCLOTH;
  ctx.font = 'bold 18px ' + DATA;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('WASD HELM · SPACE FIRE · C DUMP', 24, 758);
  ctx.restore();
}

// The footer: raised off the bottom frame so no descender touches it.
// Baseline 781 puts the descenders near 785; the inner frame line sits at
// 791, so at least 6 px of sea stay between the text and the frame.
export function drawFooter(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(242,231,206,0.85)';
  ctx.font = 'italic 14px ' + DISPLAY;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART OF THE SIX PORTS — SALTEMBER', 24, 781);
  ctx.restore();
  return { x0: 24, y0: 781 - 14, x1: 24 + 340, y1: 781 + 4, baseline: 781 };
}

// The big cinder callout banner: both lines live inside the one box.
export function drawBanner(ctx, x, y, w, h, line1, line2) {
  ctx.save();
  ctx.fillStyle = CINDER;
  rr(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = SAILCLOTH;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 29px ' + DATA;
  ctx.fillText(line1, x + w / 2, y + 36);
  ctx.font = 'bold 20px ' + DATA;
  ctx.fillText(line2, x + w / 2, y + 66);
  ctx.restore();
  return { x0: x, y0: y, x1: x + w, y1: y + h };
}
