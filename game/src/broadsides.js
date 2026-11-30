// broadsides.js — cannon arcs, target rings, damage numbers, muzzle flash,
// splashes and the dumped crates. The two arcs are the whole thesis in one
// picture: the bent red BEFORE arc and the straight brass AFTER arc.
import { BRASS, CINDER, SAILCLOTH, EMBERLINE } from './tidewater.js';

export function quadPoint(p0, p1, p2, t) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

// How far the curve bends off its chord, in pixels: the shot-1 arc must
// bend at least 60 px or it does not read as bent by the heel.
export function arcBend(p0, p1, p2) {
  const dx = p2.x - p0.x;
  const dy = p2.y - p0.y;
  const len = Math.hypot(dx, dy);
  let best = 0;
  for (let i = 0; i <= 64; i++) {
    const pt = quadPoint(p0, p1, p2, i / 64);
    const d = Math.abs(dy * pt.x - dx * pt.y + p2.x * p0.y - p2.y * p0.x) / len;
    if (d > best) best = d;
  }
  return best;
}

// The BEFORE arc: red, dashed, bent high — it sails over the sloop.
export function drawBentArc(ctx, from, to, ctrl) {
  ctx.save();
  ctx.strokeStyle = EMBERLINE;
  ctx.lineWidth = 5;
  ctx.setLineDash([15, 11]);
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(ctrl.x, ctrl.y, to.x, to.y);
  ctx.stroke();
  ctx.restore();
}

// The AFTER arc: brass, solid, nearly straight — it meets the aim point.
export function drawTrueArc(ctx, from, to, ctrl) {
  ctx.save();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(ctrl.x, ctrl.y, to.x, to.y);
  ctx.stroke();
  ctx.restore();
}

// Three concentric rings around the aim point, with a centre dot.
export const RING_RADII = [76, 52, 28];
export function drawRings(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = SAILCLOTH;
  ctx.lineWidth = 3;
  for (const r of RING_RADII) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = SAILCLOTH;
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return { cx, cy, radii: RING_RADII.slice() };
}

// Muzzle flash: a brass star where the broadside leaves the gun.
export function drawMuzzleFlash(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? 26 : 10;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// A splash column where a shot lands in the sea.
export function drawSplash(ctx, x, y, h) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242,231,206,0.9)';
  ctx.lineWidth = 3;
  for (const off of [-14, 0, 14]) {
    ctx.beginPath();
    ctx.moveTo(x + off, y);
    ctx.quadraticCurveTo(x + off * 1.4, y - h * 0.7, x + off * 1.8, y - h);
    ctx.stroke();
  }
  ctx.restore();
}

// One floating crate: brown box, rope cross, ripple ring under it.
export function drawCrate(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = 'rgba(242,231,206,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 16, 24, 6, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#8a5a28';
  ctx.fillRect(-15, -15, 30, 30);
  ctx.strokeStyle = '#5d3a16';
  ctx.lineWidth = 3;
  ctx.strokeRect(-15, -15, 30, 30);
  ctx.beginPath();
  ctx.moveTo(-15, -15);
  ctx.lineTo(15, 15);
  ctx.moveTo(15, -15);
  ctx.lineTo(-15, 15);
  ctx.stroke();
  ctx.restore();
}

// A damage number in cinder red, bold, left-anchored at (x, baselineY).
// Returns its glyph box so the caller can prove it clears the rings.
export function drawDamage(ctx, x, baselineY, text, size) {
  ctx.save();
  ctx.font = 'bold ' + size + 'px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const w = ctx.measureText(text).width;
  ctx.fillStyle = CINDER;
  ctx.fillText(text, x, baselineY);
  ctx.restore();
  return { x0: x, y0: baselineY - size, x1: x + w, y1: baselineY + size * 0.2 };
}
