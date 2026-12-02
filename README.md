# Moonlit Acres

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/putri43/gardening-game-03/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/putri43/gardening-game-03/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

A complete gardening game built for make.fun's [Make the best gardening game](https://make.fun/bounty/best-gardening-game-20261201-2200) bounty ($100 in USDC). A 28-day garden that comes alive after dark: plant five day crops and three night-blooming crops — Moonpetal, Starberry and Glowmelon — and harvest them under the moon.

## The twist: moon phases

The season runs on a 28-day moon calendar with 8 phases. Night crops only thrive after dark and pay the moon's multiplier: x0.5 at new moon, x2 at full moon (days 13–16). A lantern boosts the beds beside it, Moonpetal planted next to Starberry grows +20% (firefly synergy), meteor showers drop free pollen on night blooms, aphids and snails stunt growth until sprayed, and day 28 is the Harvest Fair — sell everything for x1.5. Press N to flip between day and night and watch the garden change.

## Play

Open `game/index.html` in a desktop browser (Chrome), or serve the `game/` folder with any static HTTP server (`node serve.ts`, then http://localhost:8080). No network needed — everything runs from local files, all art drawn in code.

- Pick a seed packet (click, or keys 1–8), then click a bed to plant
- Water tool (W) or click a planted bed to water it; moisture carries between days, rain waters for free
- Harvest tool (H) or click a glowing ripe crop to harvest it
- Spray (X) clears pests, Compost (C) feeds growth, Lantern (L) moves the light
- Next day (Enter / NEXT DAY) grows watered crops and flips day/night; Shop (S) buys seeds; Help (?)

Staged views for screenshots: `?shot=cover|day|market|harvest&seed=20261201`. Self-test: `?selftest=1` plays the rules headlessly and reports PASS/FAIL in the page title.

## How it is built

- `game/` — the playable game as static files (`index.html` plus `src/*.js`, one clear job per file: config, seeded random, world rules, renderer, input, shot staging, sound, entry point)
- `screenshots/` — real renders of the game's own code (cover: full-moon night, 24 labelled beds, the watering can in hand with water, seed and harvest inventory, and the moon calendar in one frame)

## Build the submission

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Node 24, standard library only. No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
