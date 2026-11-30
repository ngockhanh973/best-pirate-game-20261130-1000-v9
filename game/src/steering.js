// steering.js — keyboard and mouse: the helm answers at once.
// WASD helm, SPACE fire, C dump, 1/2/3 pick a card, ENTER sails on,
// R restarts from the tally, F toggles fullscreen.
import { helmTurn, rangingShot, buyPick, openBattle, dumpCargo, fireBroadside, freshPassage } from './passage.js';

export function attachKeys(win, canvas, getState, setState, redraw) {
  const doc = win.document;
  doc.addEventListener('keydown', (ev) => {
    const st = getState();
    const k = ev.key.toLowerCase();
    let used = true;
    if (st.mode === 'sail') {
      if (k === 'a' || k === 'arrowleft') helmTurn(st, -1);
      else if (k === 'd' || k === 'arrowright') helmTurn(st, 1);
      else if (k === ' ') rangingShot(st);
      else if (k === 'enter') st.mode = 'port';
      else used = false;
    } else if (st.mode === 'port') {
      if (k === '1' || k === '2' || k === '3') st.picked = Number(k) - 1;
      else if (k === 'enter') {
        if (buyPick(st)) openBattle(st);
      } else used = false;
    } else if (st.mode === 'battle') {
      if (k === 'c') dumpCargo(st);
      else if (k === ' ') fireBroadside(st);
      else if (k === 'enter' && st.kills > 0) st.mode = 'tally';
      else used = false;
    } else if (st.mode === 'tally') {
      if (k === 'r' || k === 'enter') setState(freshPassage());
      else used = false;
    } else used = false;
    if (used) {
      ev.preventDefault();
      redraw();
    }
  });
  // Mouse: clicking a card picks it, clicking SAIL ON buys and sails on.
  canvas.addEventListener('click', (ev) => {
    const st = getState();
    if (st.mode !== 'port') return;
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 1280;
    const y = ((ev.clientY - rect.top) / rect.height) * 800;
    const cards = [
      { x: 120, y: 220, w: 300, h: 340 },
      { x: 490, y: 220, w: 300, h: 340 },
      { x: 860, y: 220, w: 300, h: 340 },
    ];
    cards.forEach((c, i) => {
      if (x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) {
        st.picked = i;
        redraw();
      }
    });
    if (x >= 540 && x <= 740 && y >= 656 && y <= 706) {
      if (buyPick(st)) openBattle(st);
      redraw();
    }
  });
  doc.addEventListener('keydown', (ev) => {
    if (ev.key.toLowerCase() === 'f') {
      if (doc.fullscreenElement) doc.exitFullscreen();
      else canvas.requestFullscreen && canvas.requestFullscreen();
    }
  });
}
