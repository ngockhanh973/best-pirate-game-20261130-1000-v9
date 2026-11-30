// tidewater.js — the charted dusk sea: sky, water, isles and swell.
// SALTEMBER palette: deepwater ink, ember dusk band, brass sun, sailcloth
// chart lines on the water so the sea itself reads as a chart.
export const INK = '#0a232e';
export const CINDER = '#c8442c';
export const BRASS = '#e9b44c';
export const SAILCLOTH = '#f2e7ce';
export const LAGOON = '#57a99a';
export const RUST = '#a63d2f';
export const EMBERLINE = '#e05a3a';
export const DISPLAY = 'Palatino, "Palatino Linotype", Georgia, "Times New Roman", serif';
export const DATA = '"Trebuchet MS", Verdana, Geneva, sans-serif';

// Deterministic seeded random: the same seed paints the same grain every
// run, so screenshots are reproducible and the sea is never flat colour.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function drawSky(ctx, w) {
  const sky = ctx.createLinearGradient(0, 0, 0, 112);
  sky.addColorStop(0, '#1d0e14');
  sky.addColorStop(0.55, '#6e2a1a');
  sky.addColorStop(1, '#c85f27');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 112);
  // Thin ember horizon line where sky meets sea.
  ctx.fillStyle = '#e9b44c';
  ctx.fillRect(0, 110, w, 2);
}

export function drawSun(ctx, cx, cy, r) {
  const glow = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 2.6);
  glow.addColorStop(0, 'rgba(233,180,76,0.55)');
  glow.addColorStop(1, 'rgba(233,180,76,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - r * 2.6, cy - r * 2.6, r * 5.2, r * 5.2);
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSea(ctx, w, h, seed) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 112, w, h - 112);
  // Chart grid on the water: faint sailcloth lines, the sea's own look.
  ctx.strokeStyle = 'rgba(242,231,206,0.08)';
  ctx.lineWidth = 1;
  for (let x = 64; x < w; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 112);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 176; y < h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  // Two slow contour rings, like depth lines on a chart.
  ctx.strokeStyle = 'rgba(242,231,206,0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(300, 560, 260, 78, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(1020, 300, 230, 64, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Deterministic grain: hundreds of faint light and dark flecks so no
  // stretch of sea is one flat colour (a flat sea reads as unfinished).
  const rng = mulberry32(seed);
  for (let i = 0; i < 1100; i++) {
    const x = rng() * w;
    const y = 112 + rng() * (h - 112);
    const light = rng() > 0.5;
    ctx.fillStyle = light ? 'rgba(242,231,206,0.10)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, y, 1 + rng() * 2, 1 + rng() * 2);
  }
}

// A small wave crest: two stacked arcs, lagoon over sailcloth.
export function drawSwell(ctx, x, y, len) {
  ctx.strokeStyle = 'rgba(87,169,154,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, len, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,231,206,0.7)';
  ctx.beginPath();
  ctx.arc(x, y + 7, len * 0.7, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
}

// An isle: dashed chart ring, sand body, two palm dots, name below.
// The caller owns the centre: every isle must sit whole inside the frame
// with at least 10 px of sea between its ring and the canvas edge.
export function drawIsle(ctx, x, y, rx, ry, label) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242,231,206,0.85)';
  ctx.lineWidth = 2;
  ctx.setLineDash([9, 7]);
  ctx.beginPath();
  ctx.ellipse(x, y, rx + 12, ry + 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#d9c08a';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b4a26';
  ctx.beginPath();
  ctx.arc(x - rx * 0.3, y - 2, 3.5, 0, Math.PI * 2);
  ctx.arc(x + rx * 0.3, y + 1, 3.5, 0, Math.PI * 2);
  ctx.fill();
  if (label) {
    ctx.fillStyle = SAILCLOTH;
    ctx.font = 'bold 16px ' + DATA;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(label, x, y + ry + 24);
  }
  ctx.restore();
  return { x0: x - rx - 12, y0: y - ry - 10, x1: x + rx + 12, y1: y + ry + 10 };
}
