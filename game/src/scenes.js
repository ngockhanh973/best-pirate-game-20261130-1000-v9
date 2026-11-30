// scenes.js — the four staged shots: layout constants and composition.
// Every fix from the v9 brief is built into these numbers, not patched on:
//  1. shot-2 ENEMY pill bottom 178, CREW card top 210 — 32 px of air.
//  2. shot-2 isles sit whole inside the frame (left edge 53, right edge 1227).
//  3. shot-1 MISS pill bottom 290, tallest sail top ~321 — 31 px of air.
//  4. shot-3 "−29" sits left of the rings (box right edge ~797, ring left
//     edge at that height ~821) — clear of every ring.
//  5. footer baseline 781 on every shot: descenders end ~785, inner frame
//     line at 791 — at least 6 px of sea between text and frame.
//  6. shot-1 X moved right to (868,196): 15 px clear of the masthead.
import { freshPassage, buyPick, openBattle, dumpCargo, fireBroadside } from './passage.js';
import { drawSky, drawSea, drawSun, drawIsle, drawSwell, BRASS, SAILCLOTH } from './tidewater.js';
import { drawBrig, drawWake } from './brigantine.js';
import { drawRaider } from './raider.js';
import {
  quadPoint, arcBend, drawBentArc, drawTrueArc, drawRings, drawMuzzleFlash,
  drawSplash, drawCrate, drawDamage,
} from './broadsides.js';
import { drawChart, drawCompass } from './mapcard.js';
import { drawShipCard, drawStatCard, drawBallastBar, drawHint, drawFooter, drawBanner, pill, panelBox } from './status.js';
import { drawPort } from './harbour.js';
import { drawTally } from './tally.js';

export const AIM = { x: 880, y: 320 };
export const X_TARGET = { x: 868, y: 196 };

function frame(ctx) {
  ctx.save();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 1272, 792);
  ctx.strokeStyle = 'rgba(233,180,76,0.6)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(9, 9, 1262, 782);
  ctx.restore();
}

function arcGapOverlap(before, after) {
  const bMid = quadPoint(before.from, before.ctrl, before.to, 0.5);
  const aMid = quadPoint(after.from, after.ctrl, after.to, 0.5);
  const gap = Math.hypot(bMid.x - aMid.x, bMid.y - aMid.y);
  let close = 0;
  const total = 49;
  for (let i = 0; i < total; i++) {
    const a = quadPoint(after.from, after.ctrl, after.to, i / (total - 1));
    let near = false;
    for (let j = 0; j < total; j++) {
      const b = quadPoint(before.from, before.ctrl, before.to, j / (total - 1));
      if (Math.hypot(a.x - b.x, a.y - b.y) < 12) {
        near = true;
        break;
      }
    }
    if (near) close++;
  }
  return { gap: Math.round(gap * 10) / 10, overlap: close, overlapTotal: total };
}

function drawXMark(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#c8442c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 9, y - 9);
  ctx.lineTo(x + 9, y + 9);
  ctx.moveTo(x + 9, y - 9);
  ctx.lineTo(x - 9, y + 9);
  ctx.stroke();
  ctx.restore();
}

function centreLabel(ctx, text, x, baselineY, font, color) {
  ctx.save();
  ctx.fillStyle = color || SAILCLOTH;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, baselineY);
  ctx.restore();
}

function paintShot1(ctx, st, marks) {
  drawSky(ctx, 1280);
  drawSea(ctx, 1280, 800, 3);
  drawSun(ctx, 640, 52, 36);
  marks.isles = [
    drawIsle(ctx, 120, 228, 85, 24, 'MARROW CAY'),
    drawIsle(ctx, 572, 178, 88, 26, 'GULLREST'),
    drawIsle(ctx, 1080, 240, 88, 26, 'SALTPIRE'),
    drawIsle(ctx, 192, 618, 92, 26, 'COPPERLAW REACH'),
    drawIsle(ctx, 572, 662, 88, 26, 'WRECKBELL SOUND'),
  ];
  const brig = drawBrig(ctx, 428, 428, st.heel, 1);
  marks.sailTopY = Math.round(brig.sailTopY * 10) / 10;
  marks.muzzle = { x: Math.round(brig.muzzle.x), y: Math.round(brig.muzzle.y) };
  const arcTo = X_TARGET;
  const arcCtrl = { x: 700, y: 168 };
  drawBentArc(ctx, brig.muzzle, arcTo, arcCtrl);
  marks.arcBend = Math.round(arcBend(brig.muzzle, arcCtrl, arcTo) * 10) / 10;
  drawXMark(ctx, arcTo.x, arcTo.y);
  const sloop = drawRaider(ctx, 840, 302, 1);
  marks.sloopBox = sloop.box;
  marks.mastTop = sloop.mastTop;
  marks.sloopCentre = sloop.centre;
  marks.xTarget = { ...X_TARGET };
  centreLabel(ctx, 'CRIMSON SLOOP', 840, 388, 'bold 22px "Trebuchet MS", Verdana, sans-serif');
  pill(ctx, marks, 'pillEnemy', 840, 418, 'ENEMY 2.1 nm', { size: 20, h: 34 });
  drawWake(ctx, 180, 470, 120);
  marks.wakeStreaks = 3;
  centreLabel(ctx, 'BRINE MERIDIAN', 428, 540, 'bold 20px Palatino, Georgia, serif');
  // The MISS pill rides high: bottom 290, sail top ~321 — clear air.
  pill(ctx, marks, 'pillMiss', 400, 272, 'ARC BENDS WITH HEEL — MISS', { size: 20, h: 36 });
  drawShipCard(ctx, st);
  drawStatCard(ctx, st);
  drawChart(ctx, { x: 880, y: 548, w: 376, h: 174 }, {});
  marks.chartPorts = 6;
  const compass = drawCompass(ctx, 1152, 372, 60, 315);
  marks.compassTip = compass.tip;
  marks.compassCentre = compass.centre;
  drawSwell(ctx, 700, 640, 26);
  drawBallastBar(ctx, st);
  drawHint(ctx);
  marks.footer = drawFooter(ctx);
  frame(ctx);
}

function paintShot3(ctx, st, marks) {
  drawSky(ctx, 1280);
  drawSea(ctx, 1280, 800, 5);
  drawSun(ctx, 640, 52, 36);
  marks.isles = [
    drawIsle(ctx, 135, 275, 78, 24, 'MARROW CAY'),
    drawIsle(ctx, 192, 632, 92, 26, 'COPPERLAW REACH'),
    drawIsle(ctx, 572, 668, 88, 26, 'WRECKBELL SOUND'),
  ];
  const brig = drawBrig(ctx, 428, 428, st.heel, 1);
  marks.sailTopY = Math.round(brig.sailTopY * 10) / 10;
  marks.muzzle = { x: Math.round(brig.muzzle.x), y: Math.round(brig.muzzle.y) };
  drawMuzzleFlash(ctx, brig.muzzle.x, brig.muzzle.y);
  const before = { from: brig.muzzle, ctrl: { x: 700, y: 180 }, to: AIM };
  const after = { from: brig.muzzle, ctrl: { x: 720, y: 330 }, to: AIM };
  drawBentArc(ctx, before.from, before.to, before.ctrl);
  drawTrueArc(ctx, after.from, after.to, after.ctrl);
  const sep = arcGapOverlap(before, after);
  marks.arcGap = sep.gap;
  marks.arcOverlap = sep.overlap + '/' + sep.overlapTotal;
  marks.rings = drawRings(ctx, AIM.x, AIM.y);
  marks.aim = { ...AIM };
  // The single "−29" sits left of the rings, clear of every circle.
  marks.minus29 = drawDamage(ctx, 745, 392, '−29', 28);
  drawDamage(ctx, 205, 372, '−69', 26);
  drawSplash(ctx, 940, 380, 34);
  const sloop = drawRaider(ctx, 1065, 300, 1);
  marks.sloopBox = sloop.box;
  centreLabel(ctx, 'CRIMSON SLOOP', 1065, 420, 'bold 22px "Trebuchet MS", Verdana, sans-serif');
  pill(ctx, marks, 'pillEnemyHull', 955, 524, 'ENEMY HULL 42%', { size: 20, h: 36 });
  // The badge stays exactly where it was: it was already right.
  pill(ctx, marks, 'badge29', 960, 574, '−29 ×2', {
    size: 22, h: 36, fill: '#c8442c', color: '#f2e7ce',
  });
  drawBanner(ctx, 310, 162, 630, 84, 'DUMP CARGO TO LEVEL GUNS', 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt');
  pill(ctx, marks, 'pillBefore', 365, 298, 'BEFORE — HEEL 20° · WIDE', { size: 20, h: 36, fill: '#a63d2f' });
  pill(ctx, marks, 'pillAfter', 586, 524, 'AFTER DUMP — HEEL 9° · ON TARGET', {
    size: 20, h: 36, fill: BRASS, color: '#0a232e',
  });
  drawWake(ctx, 180, 470, 120);
  marks.wakeStreaks = 3;
  centreLabel(ctx, 'BRINE MERIDIAN', 428, 488, 'bold 20px Palatino, Georgia, serif');
  // Six dumped crates on the water, clear of the isles and the chart.
  const crateXs = [300, 390, 480, 570, 660, 750];
  for (const x of crateXs) drawCrate(ctx, x, 607, 1);
  marks.crates = crateXs.length;
  pill(ctx, marks, 'pillStruck', 215, 714, 'STRUCK — PRIZE +1,400g', {
    size: 20, h: 36, fill: BRASS, color: '#0a232e',
  });
  drawShipCard(ctx, st);
  drawStatCard(ctx, st);
  drawChart(ctx, { x: 880, y: 606, w: 376, h: 120 }, { titleSize: 16 });
  marks.chartPorts = 6;
  const compass = drawCompass(ctx, 1152, 522, 60, 270);
  marks.compassTip = compass.tip;
  marks.compassCentre = compass.centre;
  drawBallastBar(ctx, st);
  drawHint(ctx);
  marks.footer = drawFooter(ctx);
  frame(ctx);
}

// The staged canon state for each shot: the same run, four moments of it.
export function stageShot(n) {
  const st = freshPassage();
  if (n === 2) {
    st.mode = 'port';
    st.picked = 0;
    return st;
  }
  if (n === 3 || n === 4) {
    st.mode = 'port';
    st.picked = 0;
    buyPick(st);
    openBattle(st);
    dumpCargo(st);
    st.reload = 0;
    fireBroadside(st);
    st.reload = 0;
    fireBroadside(st);
    if (n === 4) st.mode = 'tally';
    return st;
  }
  return st;
}

export function paintShot(ctx, n, st, marks) {
  if (n === 1) paintShot1(ctx, st, marks);
  else if (n === 2) drawPort(ctx, st, marks);
  else if (n === 3) paintShot3(ctx, st, marks);
  else drawTally(ctx, st, marks);
}
