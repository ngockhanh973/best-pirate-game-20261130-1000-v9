// mapcard.js — the chart of the six ports and the compass rose.
// Port positions are fractions of the chart rect, so the same chart draws
// true at any size: the big inset on shots 1 and 3 and the voyage chart
// on shot 4.
import { BRASS, CINDER, SAILCLOTH, INK } from './tidewater.js';

export const PORTS = [
  { name: 'MARROW', nx: 0.12, ny: 0.48 },
  { name: 'GULLREST', nx: 0.52, ny: 0.44 },
  { name: 'SALTPIRE', nx: 0.88, ny: 0.46 },
  { name: 'COPPERLAW', nx: 0.14, ny: 0.8 },
  { name: 'WRECKBELL', nx: 0.55, ny: 0.86 },
  { name: 'BLACKTIDE', nx: 0.88, ny: 0.8 },
];

export const ROUTE = ['COPPERLAW', 'GULLREST', 'SALTPIRE'];

export function portPoint(rect, port) {
  return { x: rect.x + port.nx * rect.w, y: rect.y + port.ny * rect.h };
}

// A chart panel: dark sea, cinder border, brass title, six named ports,
// the sailed route in gold. Returns the drawn port points.
export function drawChart(ctx, rect, opts) {
  const o = opts || {};
  ctx.save();
  ctx.fillStyle = o.fill || INK;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.strokeStyle = CINDER;
  ctx.lineWidth = 2;
  ctx.strokeRect(rect.x + 1, rect.y + 1, rect.w - 2, rect.h - 2);
  ctx.fillStyle = BRASS;
  ctx.font = 'bold ' + (o.titleSize || 18) + 'px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', rect.x + 14, rect.y + 28);
  const pts = {};
  for (const p of PORTS) {
    const pt = portPoint(rect, p);
    pts[p.name] = pt;
    const visited = ROUTE.includes(p.name);
    ctx.fillStyle = visited ? BRASS : SAILCLOTH;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, visited ? 6 : 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = SAILCLOTH;
    ctx.font = 'bold 13px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.name, pt.x, pt.y - 12);
  }
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ROUTE.forEach((name, i) => {
    const pt = pts[name];
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.stroke();
  ctx.restore();
  return pts;
}

// A real compass: two rings, N/E/S/W letters, and a needle that points at
// the heading — a triangle with a tail, not a letter standing in for one.
export function drawCompass(ctx, cx, cy, r, headingDeg) {
  ctx.save();
  ctx.strokeStyle = SAILCLOTH;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = SAILCLOTH;
  ctx.font = 'bold 17px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', cx, cy - r - 14);
  ctx.fillText('S', cx, cy + r + 14);
  ctx.fillText('E', cx + r + 14, cy);
  ctx.fillText('W', cx - r - 14, cy);
  const rad = ((headingDeg - 90) * Math.PI) / 180;
  const tipX = cx + Math.cos(rad) * r * 0.62;
  const tipY = cy + Math.sin(rad) * r * 0.62;
  const tailX = cx - Math.cos(rad) * r * 0.3;
  const tailY = cy - Math.sin(rad) * r * 0.3;
  const perp = rad + Math.PI / 2;
  const w = 7;
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(cx + Math.cos(perp) * w, cy + Math.sin(perp) * w);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(cx - Math.cos(perp) * w, cy - Math.sin(perp) * w);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = SAILCLOTH;
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return { tip: { x: tipX, y: tipY }, centre: { x: cx, y: cy } };
}
