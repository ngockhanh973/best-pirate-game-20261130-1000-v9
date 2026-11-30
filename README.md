# Salt Ember — Brine Meridian

A complete pirate game for make.fun's best-pirate-game bounty (slug
`best-pirate-game-20261130-1000`). You sail the brig **Brine Meridian** on a
charted dusk sea. Cargo is ballast: loading cacao at Copperlaw Reach heels
the brig over and bends your cannon arc wide, so in the fight against the
**Crimson Sloop** you dump six crates over the side to level the guns, take
her for a 1,400g prize, and close the run with a tally of 2,860g.

## Play

- `WASD` helm (heel and speed answer at once), `SPACE` fire, `C` dump cargo
- `1/2/3` pick a card at port, `ENTER` buy and sail on, `R` restart at tally
- `F` fullscreen. Mouse works at port too: click a card, click SAIL ON.

## Canon run (one state, every shot agrees)

GOLD 1,240 → 1,060 (−180 cacao) → 2,460 (+1,400 prize) → 2,860
(+640 cargo − 240 wages). Heel 14° → 20° → 9°. Speed 9.2 → 7.8 → 8.4 kn.
Wind NW 14 kt → W 18 kt. Hull 100% → 31%. Ports 1/6 → 2/6. Kills 0 → 1.

## Run it

```
node serve.ts            # http://localhost:8080/
```

Screenshots are staged renders of the game itself:
`?shot=1&seed=1` cover, `?shot=2` the port decision, `?shot=3` the battle,
`?shot=4` the tally. No network request: every file the page loads lives
under `game/`.

## Files (one job each)

- `game/src/launch.js` — entry, loop, staging, test hooks
- `game/src/passage.js` — voyage state machine and canon numbers
- `game/src/tidewater.js` — dusk sky, charted sea, isles, swell
- `game/src/brigantine.js` — the player's brig
- `game/src/raider.js` — the enemy sloop
- `game/src/broadsides.js` — cannon arcs, rings, damage, crates
- `game/src/mapcard.js` — chart of the six ports, compass rose
- `game/src/status.js` — HUD panels, pills, banner, footer
- `game/src/harbour.js` — the port decision (pick 1 of 3)
- `game/src/tally.js` — the debrief ledger and graphs
- `game/src/steering.js` — keyboard and mouse
- `game/src/scenes.js` — the four staged shots and their layout

MIT license. Original names, art and fiction; no commercial game is copied.
