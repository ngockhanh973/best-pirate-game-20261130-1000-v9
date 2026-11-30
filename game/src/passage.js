// passage.js — the voyage state machine: one run of the brig BRINE MERIDIAN.
// Every number here is canon: the same state feeds the HUD, the battle and the
// tally, so no shot can disagree with another about gold, heel or hull.
// Canon run: GOLD 1,240 -> 1,060 (-180 cacao) -> 2,460 (+1,400 prize)
//   -> 2,860 (+640 cargo - 240 wages). 1,240-180+1,400+640-240 = 2,860.
// Prize = 100 hull x 14g. Cargo sold = 18 crates x 35g + 10g salvage = 640.
// Wages = 24 hands x 10g = 240. Heel 14 -> 20 -> 9. Speed 9.2 -> 7.8 -> 8.4 kn.
// Wind NW 14 kt -> W 18 kt. Reload 3.6s (powder 1.6s, crew 2.6s, battle 4.1s).
// Ballast 44t/120t -> 60t/120t. Cacao 12 -> 24 -> 18 (dump 6). Powder 8 -> 6.
// Crew 24. Hull 100% -> 31% (-69). Ports 1/6 -> 2/6. Kills 0 -> 1.

export const START_GOLD = 1240;
export const PRIZE_PER_HULL = 14;
export const CRATE_PRICE = 35;
export const SALVAGE = 10;
export const WAGE_PER_HAND = 10;

export const PICKS = [
  {
    key: '1', name: 'CACAO', gain: '+12 crates', cost: 180,
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    foot: 'Press 1 to select · ENTER to buy',
  },
  {
    key: '2', name: 'POWDER', gain: '+8 kegs', cost: 140,
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    foot: 'Press 2 to select · ENTER to buy',
  },
  {
    key: '3', name: 'CREW', gain: '+6 hands', cost: 200,
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    foot: 'Press 3 to select · ENTER to buy',
  },
];

export function freshPassage() {
  return {
    mode: 'sail',
    gold: START_GOLD,
    cacao: 12,
    powder: 8,
    crew: 24,
    hull: 100,
    heel: 14,
    speed: 9.2,
    windDir: 'NW',
    windKt: 14,
    reload: 0,
    reloadMax: 3.6,
    kills: 0,
    ports: 1,
    enemyHull: 100,
    ballast: 44,
    picked: 0,
    dumped: false,
    shotsFired: 0,
    prizeWon: false,
    bought: '',
  };
}

// Helm: one press of D heels the brig 1° further and costs 0.25 kn of speed;
// A does the reverse. Two D presses from the start: heel 16°, speed 8.7 kn.
export function helmTurn(st, dir) {
  if (st.mode !== 'sail') return;
  st.heel = Math.max(6, Math.min(26, st.heel + dir));
  st.speed = Math.round((9.2 - (st.heel - 14) * 0.25) * 10) / 10;
}

// A ranging shot on the open sea: spends a keg, starts the reload clock,
// and cannot hurt the sloop at 2.1 nm — the arc bends wide with the heel.
export function rangingShot(st) {
  if (st.mode !== 'sail' || st.reload > 0 || st.powder <= 0) return false;
  st.powder -= 1;
  st.reload = st.reloadMax;
  st.shotsFired += 1;
  return true;
}

// Buy the picked card at Copperlaw Reach. Cacao is the canon pick.
export function buyPick(st) {
  if (st.mode !== 'port') return false;
  const pick = PICKS[st.picked];
  if (!pick || st.gold < pick.cost) return false;
  st.gold -= pick.cost;
  st.bought = pick.name;
  if (pick.name === 'CACAO') {
    st.cacao += 12;
    st.heel = 20;
    st.speed = 7.8;
    st.ballast = 60;
  } else if (pick.name === 'POWDER') {
    st.powder += 8;
    st.reloadMax = 1.6;
    st.heel = 17;
  } else {
    st.crew += 6;
    st.reloadMax = 2.6;
    st.speed = 9.8;
  }
  return true;
}

// Sailing into the fight: the sloop fires first (-69 hull), the wind veers
// west and freshens, and the guns take longer to run out (4.1s).
export function openBattle(st) {
  if (st.mode !== 'port') return false;
  st.mode = 'battle';
  st.hull = 31;
  st.windDir = 'W';
  st.windKt = 18;
  st.reloadMax = 4.1;
  st.reload = 0;
  st.ports = 2;
  return true;
}

// The thesis, as an action: dump 6 crates over the side and the brig
// levels out — heel 20° -> 9°, speed 7.8 -> 8.4 kn — so the guns bear.
export function dumpCargo(st) {
  if (st.mode !== 'battle' || st.dumped || st.cacao < 6) return false;
  st.cacao -= 6;
  st.heel = 9;
  st.speed = 8.4;
  st.dumped = true;
  return true;
}

// Fire a broadside. Before the dump the bent arc misses; after it, each
// hit takes 29 hull off the sloop. Two hits strike her: 100 -> 71 -> 42,
// the prize of 100 hull x 14g = 1,400g is won once, and she is taken.
export function fireBroadside(st) {
  if (st.mode !== 'battle' || st.reload > 0 || st.powder <= 0) return false;
  st.powder -= 1;
  st.reload = st.reloadMax;
  st.shotsFired += 1;
  if (!st.dumped) return true;
  st.enemyHull = Math.max(0, st.enemyHull - 29);
  if (st.enemyHull === 42 && !st.prizeWon) {
    st.prizeWon = true;
    st.kills = 1;
    st.gold += 100 * PRIZE_PER_HULL;
  }
  return true;
}

export function cargoValue(st) {
  return st.cacao * CRATE_PRICE + SALVAGE;
}

export function wageBill(st) {
  return st.crew * WAGE_PER_HAND;
}

// Profit of the run so far: prize + cargo sold. 1,400 + 640 = 2,040.
export function runProfit(st) {
  return (st.prizeWon ? 100 * PRIZE_PER_HULL : 0) + (st.mode === 'tally' ? cargoValue(st) : 0);
}

export function tallyRows(st) {
  const prize = st.prizeWon ? 100 * PRIZE_PER_HULL : 0;
  const cargo = cargoValue(st);
  const wages = wageBill(st);
  const rows = [
    { label: 'START GOLD', value: START_GOLD },
    { label: 'PORT: CACAO', value: -180 },
    { label: 'PRIZE', value: prize },
    { label: 'CARGO SOLD ' + st.cacao + ' crates', value: cargo },
    { label: 'CREW WAGES ' + st.crew + ' hands', value: -wages },
  ];
  const final = START_GOLD - 180 + prize + cargo - wages;
  return { rows, final };
}

export function tickPassage(st, dt) {
  if (st.reload > 0) st.reload = Math.max(0, st.reload - dt);
}
