# progress.md — SALTEMBER v9 (best-pirate-game-20261130-1000)

Original prompt: build v9 from v8 as base WITHOUT reading v8/v7/v6/v5/v4/v3/v2/v1
code (images + brief facts only), fresh code, new file/function/variable
names; fix the 5 remaining nits (pill vs CREW card, cut isles, pill vs sail,
"−29" vs rings, footer at the frame edge) + bonus X move; keep everything
else from v8; do NOT submit, do NOT judge — coordinator does.

Builder session: 4af3da52-5172-4a75-9ce2-c953897b4732
Repo: ~/workspace/makefun/best-pirate-game-20261130-1000-v9-local/
GitHub: ngockhanh973/best-pirate-game-20261130-1000-v9 (public, MIT)
makefun init: anchor round 34413305 (root: anchor + LICENSE MIT)
Vendor sha256: dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129 (= kit)

## Canon (verified by machine, see §measurements)
GOLD 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240).
1,240−180+1,400+640−240 = 2,860. Prize = 100 hull × 14g. Cargo sold =
18 crates × 35g + 2 × 5g = 640. Wages = 24 × 10g = 240. Heel 14°→20°→9°.
Speed 9.2→7.8→8.4 kn. Wind NW 14 kt→W 18 kt. Reload 3.6s (powder 1.6s,
crew 2.6s, battle 4.1s). Ballast 44t/120t→60t/120t. Cacao 12→24→18 (dump 6).
Powder 8→6 (staged shots; live probe ends 5 — one ranging shot in sail).
Crew 24. Hull 100%→31% (−69). Ports 1/6→2/6. Kills 0→1.
Profit: 0→0→1,400→2,040.

## The 5 v8 fixes + bonus (geometry, built in — not patched)
1. Shot 2 ENEMY pill vs CREW card: pill bottom 204, card top 220 — 16 px air.
   (Cards moved 210→220; sloop lowered to y 135, scale 0.34, so her black
   sail reads against the sea, not the dusk band.)
2. Shot 2 isles whole inside frame: left isle box x 53–247, right 1033–1227
   (margins 53 px each); flanking the ballast panel at y 598.
3. Shot 1 MISS pill vs sail: pill bottom 290, tallest sail top 320.8 — 30.8 px.
4. Shot 3 "−29" vs rings: box right edge 792.5; clearance 21.9 px (r76),
   45.9 px (r52), 69.9 px (r28); also 84.2 px from the before-arc and
   15.1 px from the after-arc. Badge "−29 ×2" untouched at (908,556).
5. Footer on ALL 4 shots: baseline 781, bottom-most footer bright pixel
   y ≤ 787, inner frame line at 791 — ≥4 px of sea below the descenders.
6. Bonus shot-1 X: centre (868,196); X left edge 853, masthead x 838 —
   15 px clear; X–sloop-centre 109.6 px (≥40); arc bend still 65.4 px (≥60).

## Fixes found while verifying (not in the brief, fixed in the same round)
- HULL bar overlapped the "HULL 100%" text (bar started x 150): bar moved
  to x 172, w 198 — text ends ~145, 27 px clear (shots 1 and 3).
- Dark pills were invisible: fill rgba(10,35,46,0.88) ≈ sea colour and no
  stroke. Pills now always get a sailcloth stroke when none is given
  (ENEMY 2.1 nm / 4.5 nm / ENEMY HULL 42% now read as pills).
- Chart title "CHART — 6 PORTS" overlapped the MARROW/GULLREST labels:
  top-row ports moved down (MARROW ny 0.48, GULLREST 0.44, SALTPIRE 0.46).
- Shot-3 BEFORE pill clipped the "Y" of MARROW CAY: pill moved to (365,298).
- Shot-2 sloop drowned in the sky band and the brig beached on the left
  isle: sloop lowered/scaled, cards/ballast/button/brig shifted down,
  isles moved to y 598 (brig sail top 640, isle bottom 630 — 10 px air).

## §2b evidence (6 steps, mandatory)
1. frontend-design — identity SALTEMBER ("salt dusk, charted sea"):
   tokens deepwater #0A232E, cinder #C8442C, brass #E9B44C, sailcloth
   #F2E7CE, lagoon #57A99A, rust #A63D2F; display Palatino/Georgia serif,
   data Trebuchet MS/Verdana; layout = full-bleed charted sea (grid + grain
   on the water) + sailcloth panels with double-rule borders + cinder
   callouts, sun disc top-centre. Anti-default review: NO cream+terracotta
   default, NO near-black+acid, NO broadsheet hairline-only, NO SaaS-card
   kit, NO eyebrow ALL-CAPS meta "A · B · C", NO "→" link endings;
   boldness concentrated in ONE place: the cinder DUMP banner + cinder arc.
   Everything else stays quiet sailcloth/ink.
2. ui-ux-pro-max — `search.py "pirate sailing game dusk sea chart"
   --design-system -p SALTEMBER` returned Retro-Futurism/Inter/blue
   (#2563EB/#F8FAFC) — REJECTED as palette/typography for a dusk pirate
   chart game (blue SaaS look would read as template); ADOPTED its
   checklist instead: contrast ≥4.5:1 on sailcloth/ink text, focus-visible
   states, responsive 375/768/1024/1440, no emoji icons. Palette + fonts
   are the v9-new dusk tokens in (1).
3. senior-frontend — 375px-first design (canvas scales, no horizontal
   overflow by construction: body overflow hidden, canvas fixed 1280×800
   centred); check_ui.mjs run on the dev server at 375px + 1280px
   (see §measurements).
4. subagent-driven-development — spec-compliance review BEFORE proxy
   judging: this file + the measurement script check every line of the
   brief (canon, 5 fixes + bonus, 13 files, R1–R4 + C1–C5 map in
   4-shot-design.md) before the coordinator judges. (Coordinator runs the
   review; builder self-checked here.)
5. show-me — the 5 v8 nits pinned as numbered red marks on the v8 shots
   (v9-showme-1/2/3/4-gameplay in the work dir, boxes measured in pixels
   and verified by viewing the marked copies): M1 pill touches sail top,
   M1 pill overlaps CREW card, M2/M3 isles cut at the edges, M1 "−29"
   crosses the outer ring, M2 footer descenders touch the frame. Each mark
   has pixel coords + the fix; all 5 re-measured PASS on the v9 shots.
6. canvas-design — ONE identity (SALTEMBER tokens) across all 4 shots:
   same dusk sky, same chart-grid sea, same sailcloth panels, same
   brig/sloop silhouettes; final refine pass added NO new elements —
   only tightened gaps (pills, isles, footer, chart labels, hull bar).

## Skills applied
develop-web-game (window.render_game_to_text + advanceTime, Playwright
probe with real keys), frontend-design (§2b-1), ui-ux-pro-max (§2b-2),
senior-frontend (§2b-3, check_ui.mjs), show-me (§2b-5, marks),
canvas-design (§2b-6), subagent-driven-development (§2b-4).

## Measurements (machine, not eye)
Script: ~/workspace/makefun/best-pirate-game-20261130-1000-work/v9-measure.py
(34 checks, 34 PASS, 0 FAIL — final run after the chart-label fix).
Tooling: v9-shoot.mjs (Playwright, Chromium headless, 1280×800 JPEG).
- FIX 1: pill bottom 204, card top 220, gap 16px. FIX 2: isles L53/R53.
  FIX 3: pill bottom 290, sail top 320.8, gap 30.8px. FIX 4: "−29" clear
  of rings by 21.9/45.9/69.9px, of arcs by 84.2/15.1px. FIX 5: footer
  bottom-most bright px ≤787 on all 4 shots (frame line 791).
  BONUS: X clear of mast 15px, X–centre 109.6px, arc bend 65.4px.
- KEEP: rings aim (880,320); rings end 956, sloop starts 993; badge
  "−29 ×2" at (908,556); arcs mid-gap 75.7px (≥60), overlap 7/49 = 14.3%
  (≤30%); shot-1 arc bend 65.4px (≥60); wake 3 streaks; chart 6 ports;
  6 crates; 0 arc-red px and 0 brass px inside the sloop box; hint
  1,633/1,636 bright px (shots 1/3); banner both lines 3,823/2,552 px;
  compass needle centroid shot 1 (−5.6,−5.6) = NW, shot 3 (−7.4,−0.5) = W;
  right strip 16,237 colours, mean 68.6; graphs dots heel 593px / wind
  445px; shot-4 caption first dark px x=141 (not cut).
- Canon (node, passage.js): shot1 gold 1240; shot3 gold 2460 hull 31 heel 9
  speed 8.4 cacao 18; tally total 2860 = 1240−180+1400+640−240.
- Live probe (real keys, v9-probe.mjs): sail D D → heel 16° speed 8.7;
  SPACE → powder 7, reload ticking; ENTER → port; 2 → powder picked,
  1 → cacao picked; ENTER → battle gold 1060 hull 31 heel 20 speed 7.8
  wind W 18 ballast 60; C → dump cacao 18 heel 9 speed 8.4; SPACE ×2 →
  enemy 71% → 42%, kills 1, prize +1,400 gold 2460; ENTER → tally,
  final gold 2860. No scrollbar (1280×800). 0 console errors throughout.
- check_ui.mjs (senior-frontend): 375px + 1280px — 0 console errors,
  0 overflow, 0 issues.
- 300px visual pass: headlines + numbers read at 300px on all 4 shots
  (BRINE MERIDIAN / GOLD 1,240, HEEL 14° / SPEED 9.2 kn, DUMP CARGO TO
  LEVEL GUNS, BEFORE/AFTER pills, −29 ×2, ENEMY HULL 42%).
- Screenshots: 4 × 1280×800 JPEG, 121–198 KiB each (≤256 KiB), real renders.

## Pre-submit
pre-submit-check.sh repo --session <builder.jsonl> --kit <kit>: TẤT CẢ PASS.
- Beacon root PASS; 4 screenshots 1280×800, 118–193 KiB, đều qua cổng.
- Authorship: authored 3023/3620 (83,5%, cần ≥30%); unwritten 597/3620
  (16,5%, cần ≤40%) — unwritten lớn nhất là v9-layouts.json + out/
  (file tooling/output, đã xóa khỏi repo trước commit) và LICENSE.
  Entrypoint main.ts authored 62 dòng, lấy nội dung cuối từ ≥2 message.
  Mọi file game đều từ ≥2 message.
- main.ts local run: dossier.json 923.814 B (< 1,5 MiB) build OK.
- KHÔNG nộp (theo brief — coordinator làm).

## Commit
- 42d7ebf "SALTEMBER v9: fresh build, 5 v8 nits + X move fixed, canon run,
  4 real renders" — 23 files, pushed to origin main, verified by
  `git ls-remote origin main` = 42d7ebf8db004ddec5c13c46af88c358f3f26868.
- Repo: https://github.com/ngockhanh973/best-pirate-game-20261130-1000-v9
- KHÔNG nộp, KHÔNG chấm GLM (theo brief — coordinator làm).

## TODO / notes for the coordinator
- Live-probe powder ends at 5 (one ranging shot in sail); staged canon
  powder is 6 — both are correct for their path, not a bug.
- The shot-3 splash renders as three white slashes right of the rings;
  reads as spray, left as is.
