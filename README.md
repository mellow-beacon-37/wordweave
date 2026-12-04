# wordweave

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mellow-beacon-37/wordweave/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mellow-beacon-37/wordweave/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game, built as an entry for the make.fun bounty
**u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01**
("Build a Word Game People Want to Play").

## The wordplay at its heart

Most word games let you hunt words in isolation. **WordWeave makes every word
a link in a chain.** Trace a word Boggle-style across the 5×5 grid — then its
tiles turn gold, and your *next* word must touch at least one gold anchor tile.
Chain words back-to-back to raise your multiplier (up to ×8), while the tiles
you use cascade away and fresh letters fall in, so the board you planned on is
never the board you get next. The tension is the game: a long word is worth
more, but a short word that lands on an anchor keeps the chain alive.

## Play

Open `game/index.html` in any desktop browser — no server, no network, no
assets to download. Everything (word list, art, sound, logic) is
self-contained in that one file.

- **Trace words** by dragging across touching letters (each tile once per
  word), or tap tiles one by one and hit Submit. Keyboard works too: arrow
  keys move the cursor, Space picks a tile, Enter submits.
- **The chain rule:** after your first word, every word must include a
  ★ gold anchor tile from the previous word. Score = letters × 10 × chain
  multiplier.
- **The grid weaves:** used tiles cascade away and fresh letters fall in.
- **Levels:** every 6 words the level rises, the minimum word gets longer
  (3 → 4 → 5) and you earn +10 seconds. 3 minutes on the clock.
- **Stuck?** Shuffle (button or S) re-deals the whole grid — at the cost of
  resetting your chain multiplier to ×1.
- **Feedback:** live score / chain / level HUD, a found-words list with your
  best word highlighted, toasts for every accepted or rejected word, and
  synthesized WebAudio blips with mute (M). Pause with P, restart with R.

## Repo layout

- `game/index.html` — the whole game (single self-contained file, incl. a
  curated 16,753-word dictionary).
- `main.ts` — the make.fun program entrypoint (Node 22, erasable TypeScript,
  stdlib only): copies `game/index.html` to `$MAKEFUN_OUTPUT_DIR/index.html`,
  mirrors `game/` and `screenshots/`, and writes `/output/dossier.json`
  via the competition's vendor `buildDossier`.
- `vendor/makefun-game.ts` — the competition kit's vendor file, copied
  byte-for-byte unchanged, used exactly as its header directs.
- `screenshots/` — real captures of the game running in Chromium.
- `.makefun/owner.json` — the account wallet that owns this entry.

## Run it

```sh
node main.ts
```

This writes the game to `out/` (or `$MAKEFUN_OUTPUT_DIR` when set) — open
`out/index.html` in a browser. Or open `game/index.html` directly.

Deterministic: two runs into fresh directories produce byte-identical outputs.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7yd20ms9&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
