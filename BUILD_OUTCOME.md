# BUILD OUTCOME — Moonlit Acres v3 (best-gardening-game-20261201-2200)

Built fresh in-session 2 Dec 2026 (~19:30–23:20 WITA) from WIN_THESIS_V3.md. No v2 file copied verbatim; no winner repo code copied (techniques only).

## What was built

Canvas 2D gardening game, 1280x720, deterministic seeded RNG, English UI only.
Twist: 28-day moon calendar with 8 phases — 3 night-bloom crops (Moonpetal,
Starberry, Glowmelon) pay the moon multiplier (new moon x0.5 → full moon x2).
Systems implemented for real: plant/water/harvest/nextDay, moisture carried
between days, lantern radius boost, firefly synergy +20% (Moonpetal beside
Starberry), pests (aphid/snail/mildew) + spray, weather (clear/rain/cloudy/
meteor shower = free night pollen), Harvest Fair day 28 (sell x1.5), 3 quests
with progress bars, coins/XP/level, stamina, ledger, day/night toggle (N).
Cover is the full-moon night view — the only night cover in a field of day gardens.

## Files (v3/)

- `game/src/` — random.js (21), config.js (102), state.js (273), render.js (686),
  input.js (107), shots.js (143), sound.js (41), main.js (269) = 1,642 lines,
  all written fresh this session. `game/index.html` (21 lines, 1,063 bytes).
- `main.ts` (175 lines) — dossier program adapted from the kit starter; final
  content from 2 messages (line 2 edited in a separate message, per authorship rule).
- `vendor/makefun-game.ts` — copied UNCHANGED from the kit starter.
- `serve.ts`, `LICENSE` (MIT) — copied from the kit starter.
- `README.md` — written fresh (3 make.fun badge lines reused from v2, boilerplate).
- `screenshots/` — 4 real renders of this code:
  - 1-cover.jpg 169,760 B — full-moon night, 24 labelled beds, can + water arc,
    seed satchel + harvest basket, moon calendar
  - 2-day.jpg 158,923 B — daylight planting, day 5
  - 3-market.jpg 169,550 B — market/shop open, day 11 waxing gibbous
  - 4-harvest.jpg 170,268 B — Harvest Fair day 28, all quests done, value 926g
  - All 1280x720, all ≤256 KiB. All 4 viewed by the builder and confirmed to
    show all 4 required elements.
- `out/dossier.json` — local dossier run output (962,570 B; text 68,878 B).

## Verification

- `?selftest=1` → **SELFTEST PASS (17/17)** (re-run after the last render fix).
  Covers: plant all 8 crops, watering, full-vs-new moon growth (4x), synergy
  +20%, dry-bed stall, ripen + harvest, fair-day x1.5, sellAll, pest stunt +
  spray, buy/broke, compost, quest tracking, day/night flip + stamina, tuning.
- Dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` → **exit 0**,
  writes `out/dossier.json` (cover index 0, 4 images, text 68,878 B < 160 KiB cap).
- No network requests: grep over `game/` finds no fetch/XHR/external URLs
  (only make.fun badge links in README.md). `game/index.html` is 1,063 B.
- Dev server ran on port 8123 (8080 was already taken by another task's server).

## Known weaknesses (honest)

- The water arc is short (can spout sits close to the first bed column) — the
  droplets + stream line are visible, but the pour reads more as "can held over
  beds" than a long dramatic arc.
- Night-bloom glow halos are subtle at 1280x720; the "night" read comes mostly
  from the sky, moon, fireflies and lantern pools rather than the plants alone.
- The harvest shot's callout "Tonight: Waning Crescent" sits tight against its
  panel's right edge (fits, but snug).
- No live play-test by a human — only the scripted selftest and staged shots.
