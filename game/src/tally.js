// tally.js — the debrief: THE TALLY. The ledger adds up line by line to
// 2,860, the heel and wind graphs show the run's three points with dots,
// and three next-voyage picks close the run.
import { tallyRows } from './passage.js';
import { drawSky, drawSea, BRASS, CINDER, SAILCLOTH, INK, DISPLAY, DATA } from './tidewater.js';
import { drawChart } from './mapcard.js';
import { panelBox, pill, drawFooter } from './status.js';

// A three-point line graph with a dot on every point and its value beside
// it: heel 14 -> 20 -> 9, wind 14 -> 14 -> 18.
function drawGraph(ctx, x, y, w, h, title, unit, points, color) {
  ctx.save();
  ctx.fillStyle = SAILCLOTH;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = INK;
  ctx.font = 'bold 17px ' + DATA;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(title + ' ' + unit, x + 10, y + 22);
  const lo = Math.min(...points) - 2;
  const hi = Math.max(...points) + 2;
  const px = (i) => x + 22 + (i * (w - 44)) / 2;
  const py = (v) => y + h - 18 - ((v - lo) / (hi - lo)) * (h - 44);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach((v, i) => {
    if (i === 0) ctx.moveTo(px(i), py(v));
    else ctx.lineTo(px(i), py(v));
  });
  ctx.stroke();
  ctx.fillStyle = color;
  points.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(px(i), py(v), 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 15px ' + DATA;
    ctx.textAlign = i === 0 ? 'left' : 'center';
    ctx.fillText(String(v), px(i) + (i === 0 ? 8 : 0), py(v) - 9);
  });
  ctx.restore();
}

export function drawTally(ctx, st, marks) {
  drawSky(ctx, 1280);
  drawSea(ctx, 1280, 800, 11);
  // The big parchment sheet.
  panelBox(ctx, 88, 52, 1104, 696);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.font = 'bold 44px ' + DISPLAY;
  ctx.fillText('THE TALLY', 640, 112);
  ctx.fillStyle = '#6b4a26';
  ctx.font = 'bold 36px ' + DISPLAY;
  ctx.fillText('GOLD ' + tallyRows(st).final.toLocaleString('en-US'), 640, 160);
  ctx.restore();
  pill(ctx, marks, 'newBest', 640, 198, '★ NEW BEST', {
    fill: BRASS,
    color: INK,
    size: 22,
    h: 40,
  });
  // Left: the voyage chart, the route caption, the two graphs.
  ctx.save();
  ctx.fillStyle = INK;
  ctx.font = 'bold 22px ' + DISPLAY;
  ctx.textAlign = 'left';
  ctx.fillText('THE VOYAGE', 140, 268);
  ctx.restore();
  drawChart(ctx, { x: 140, y: 288, w: 420, h: 160 }, { titleSize: 17 });
  ctx.save();
  ctx.fillStyle = '#6b4a26';
  ctx.font = 'italic 17px ' + DISPLAY;
  ctx.textAlign = 'left';
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 140, 472);
  ctx.restore();
  drawGraph(ctx, 140, 496, 190, 96, 'HEEL', '°', [14, 20, 9], CINDER);
  drawGraph(ctx, 360, 496, 190, 96, 'WIND', 'kt', [14, 14, 18], '#2e7d6b');
  // Right: the ledger, line by line, adding to the final.
  const { rows, final } = tallyRows(st);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.font = 'bold 22px ' + DISPLAY;
  ctx.fillText('LEDGER', 620, 268);
  ctx.font = 'bold 21px ' + DATA;
  rows.forEach((row, i) => {
    const y = 306 + i * 38;
    ctx.fillText(row.label, 620, y);
    const val = (row.value >= 0 ? '+' : '−') + Math.abs(row.value).toLocaleString('en-US');
    ctx.textAlign = 'right';
    ctx.fillText(row.label === 'START GOLD' ? row.value.toLocaleString('en-US') : val, 1120, y);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(620, 482);
  ctx.lineTo(1120, 482);
  ctx.stroke();
  ctx.font = 'bold 26px ' + DATA;
  ctx.fillText('FINAL GOLD', 620, 528);
  ctx.textAlign = 'right';
  ctx.fillText(final.toLocaleString('en-US'), 1120, 528);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6b4a26';
  ctx.font = '18px ' + DATA;
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 620, 566);
  ctx.fillStyle = INK;
  ctx.font = 'bold 24px ' + DISPLAY;
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 620, 612);
  ctx.font = '20px ' + DATA;
  ctx.fillText('1 · SAIL NORTH — ICE & IVORY', 620, 650);
  ctx.fillText('2 · SAIL EAST — SPICE & STORM', 620, 684);
  ctx.fillText('3 · SAIL SOUTH — WRECK & GOLD', 620, 718);
  ctx.restore();
  marks.footer = drawFooter(ctx);
  ctx.save();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 1272, 792);
  ctx.strokeStyle = 'rgba(233,180,76,0.6)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(9, 9, 1262, 782);
  ctx.restore();
}
