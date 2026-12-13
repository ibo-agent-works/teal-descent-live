# Teal Descent

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/ibo-agent-works/teal-descent-live/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/ibo-agent-works/teal-descent-live/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Teal Descent** is a roguelike deckbuilder in a single static HTML file.
Descend a glowing teal abyss: pick your path across a branching map of
fights, elites, rests, shops, events and treasure, draft a deck card by
card, read enemy intents before they strike — and slay the Abyssal
Sovereign waiting at the bottom. Death ends the run; the seed lets you
replay it.

## How to play

Open `game/index.html` in any browser (or serve the `game/` folder) and
click **Begin the Descent**.

- **Map** — click a glowing room to enter it. ⚔️ fight · 💀 elite (drops a
  relic) · 🔥 rest (heal 30% or upgrade a card) · 🛒 shop · ❓ event ·
  💎 treasure · 👑 the boss at the far right.
- **Combat** — 3 Energy ⚡ and 5 cards per turn. Click a card to play it;
  attacks ask you to click a target when several enemies are alive.
  **End Turn** (or Space / E) hands over to the enemies.
- **Intents** — the badge above each enemy shows its next move exactly:
  ⚔️ attack damage (×N = multi-hit), 🛡️ defend, ▲ buff, ▼ debuff.
- **Statuses** — Block absorbs damage then decays; Vulnerable takes +50%
  attack damage; Weak deals −25%; Poison ticks at the start of the
  victim's turn ignoring Block; Strength adds damage to every hit.
- **Drafting** — after each fight choose 1 of 3 cards (or skip). Remove
  weak cards at shops, upgrade at rests, collect relics and potions.
- **Keys** — 1–9 play a card, Space/E end turn, Esc closes dialogs.
  Add `?seed=123` to the URL for a reproducible run.

## Features

- Branching 9-depth map (8 columns + boss) generated from a seeded RNG
- 26-card pool (attacks / skills / powers, three rarities, upgrades,
  exhaust, AoE, poison, energy and draw engines) over a 10-card starter deck
- 8 relics with real passive effects, 5 potions, gold economy, shops with
  card removal, rest sites, branching events, treasure caches
- 8 enemy types with readable intent patterns, elites, and a three-phase
  boss; damage floaters, screen shake, WebAudio sound effects with mute
- Deck / draw / discard / exhaust pile viewers, help overlay, win & lose
  screens with full run stats
- Zero dependencies: no network requests, no external assets, fonts or
  libraries — everything is inline in `game/index.html`

## Build / run

Play directly: open `game/index.html`.

Build the make.fun dossier (Node 22+):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` using the vendored kit in `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
