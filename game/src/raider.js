// raider.js — the enemy sloop CRIMSON SLOOP: one mast, a black-and-red
// lateen sail, a low black hull. A silhouette nothing like the brig's two
// amber square sails, so the two ships read apart at a glance.
import { CINDER } from './tidewater.js';

// Draw the sloop centred on (cx, cy) at the given scale. Returns its
// bounding box, the mast-top point and the centre, for the aim checks.
export function drawRaider(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  // Low black hull with a red waterline stripe.
  ctx.fillStyle = '#14100e';
  ctx.beginPath();
  ctx.moveTo(-64, -4);
  ctx.lineTo(62, -4);
  ctx.lineTo(72, 12);
  ctx.lineTo(58, 24);
  ctx.lineTo(-58, 24);
  ctx.lineTo(-70, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = CINDER;
  ctx.fillRect(-66, 6, 132, 4);
  // Single mast, raked forward.
  ctx.strokeStyle = '#241812';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(6, -4);
  ctx.lineTo(-2, -92);
  ctx.stroke();
  // Lateen sail: black triangle with a red lower panel.
  ctx.fillStyle = '#1c1512';
  ctx.beginPath();
  ctx.moveTo(-2, -92);
  ctx.lineTo(58, 2);
  ctx.lineTo(-58, 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = CINDER;
  ctx.beginPath();
  ctx.moveTo(-2, -30);
  ctx.lineTo(58, 2);
  ctx.lineTo(-58, 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0d0a08';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-2, -92);
  ctx.lineTo(58, 2);
  ctx.moveTo(-2, -92);
  ctx.lineTo(-58, 2);
  ctx.stroke();
  // Black pennant.
  ctx.fillStyle = '#14100e';
  ctx.beginPath();
  ctx.moveTo(-2, -92);
  ctx.lineTo(22, -86);
  ctx.lineTo(-2, -80);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  return {
    box: { x0: cx - 72 * scale, y0: cy - 92 * scale, x1: cx + 72 * scale, y1: cy + 24 * scale },
    mastTop: { x: cx - 2 * scale, y: cy - 92 * scale },
    centre: { x: cx, y: cy },
  };
}
