// brigantine.js — the player's brig BRINE MERIDIAN: two masts, amber square
// sails, a dark hull with brass portholes. The heel is a real rotation, so
// the sails lean and the muzzle point moves with the ship.
import { BRASS } from './tidewater.js';

function rotPt(cx, cy, px, py, rad) {
  const dx = px - cx;
  const dy = py - cy;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return { x: cx + dx * c - dy * s, y: cy + dx * s + dy * c };
}

// Draw the brig heeled by heelDeg around (cx, cy) at the given scale.
// Returns the bow-gun muzzle point and the top of the tallest sail,
// both in canvas coordinates, for the arc and the pill-gap checks.
export function drawBrig(ctx, cx, cy, heelDeg, scale) {
  const rad = (heelDeg * Math.PI) / 180;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rad);
  ctx.scale(scale, scale);
  // Hull: long dark hull with a brass sheer line and a red stern.
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath();
  ctx.moveTo(-128, -6);
  ctx.lineTo(122, -6);
  ctx.lineTo(138, 10);
  ctx.lineTo(118, 30);
  ctx.lineTo(-118, 30);
  ctx.lineTo(-134, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a63d2f';
  ctx.fillRect(-134, -6, 12, 16);
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-128, -6);
  ctx.lineTo(122, -6);
  ctx.stroke();
  // Brass portholes along the hull.
  ctx.fillStyle = BRASS;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(-96 + i * 32, 14, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Two masts.
  ctx.strokeStyle = '#3a2416';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-58, -6);
  ctx.lineTo(-58, -96);
  ctx.moveTo(58, -6);
  ctx.lineTo(58, -88);
  ctx.stroke();
  // Amber square sails, shaded at the foot, with yard lines.
  for (const mx of [-58, 58]) {
    const top = mx === -58 ? -96 : -88;
    const w = mx === -58 ? 104 : 92;
    const grad = ctx.createLinearGradient(0, top, 0, -12);
    grad.addColorStop(0, '#f4c95d');
    grad.addColorStop(1, '#c98a2e');
    ctx.fillStyle = grad;
    ctx.fillRect(mx - w / 2, top, w, -12 - top);
    ctx.strokeStyle = '#7a4d16';
    ctx.lineWidth = 2;
    ctx.strokeRect(mx - w / 2, top, w, -12 - top);
    ctx.beginPath();
    ctx.moveTo(mx - w / 2, top + (-12 - top) / 2);
    ctx.lineTo(mx + w / 2, top + (-12 - top) / 2);
    ctx.stroke();
  }
  // Red pennant on the main mast.
  ctx.fillStyle = '#c8442c';
  ctx.beginPath();
  ctx.moveTo(-58, -96);
  ctx.lineTo(-34, -90);
  ctx.lineTo(-58, -84);
  ctx.closePath();
  ctx.fill();
  // Bow gun: the muzzle the cannon arcs leave from.
  ctx.fillStyle = '#14100e';
  ctx.beginPath();
  ctx.arc(126, -2, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  const muzzle = rotPt(cx, cy, cx + 138 * scale, cy - 2 * scale, rad);
  const sailTop = rotPt(cx, cy, cx - 58 * scale, cy - 96 * scale, rad);
  const sailTop2 = rotPt(cx, cy, cx + 58 * scale, cy - 88 * scale, rad);
  return { muzzle, sailTopY: Math.min(sailTop.y, sailTop2.y) };
}

// Three wake streaks trailing the stern, curved with the turn.
export function drawWake(ctx, x, y, len) {
  ctx.strokeStyle = 'rgba(242,231,206,0.85)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const yy = y + i * 13;
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.quadraticCurveTo(x + len * 0.5, yy + 6, x + len, yy - 2);
    ctx.stroke();
  }
  ctx.lineCap = 'butt';
}
