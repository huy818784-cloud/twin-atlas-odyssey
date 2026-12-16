# Twin Atlas Odyssey — 48 Worlds · 720 Differences · 12 Trick Types · 144 Stars · 16 Achievements · 5 Modes

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/huy818784-cloud/twin-atlas-odyssey/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/huy818784-cloud/twin-atlas-odyssey/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference odyssey across **48 hand-tuned procedural worlds** (12 biomes × 4 seasons:
Harbor Bay, Pine Forest, Desert Oasis, Snow Village, Neon City, Coral Reef, Volcano Isle,
Cherry Garden, Farm Valley, Crystal Cave, Sky Islands, Autumn Market — each in Spring, Summer,
Autumn and Winter). Every world hides **15 differences**, for **720 differences** in total,
drawn from **12 trick types**: color swap, missing object, extra object, size change, rotation,
mirror flip, pattern change, count change, shadow shift, glow toggle, position nudge and
symbol swap. Earn up to **3 stars per world (144 total)**, unlock **16 achievements**, and hunt
in **5 modes**: Classic, Timed Blitz (90 seconds), Daily Challenge (date-seeded), Zen
(no timer, unlimited hints) and Hardcore (3 mistakes, no hints).

## Systems

- **Combo & streak scoring** — finds within 6 seconds chain the multiplier up to ×15 (100 pts × combo); mistakes cost 25 pts and reset the chain.
- **Hint system** — golden pulsing ring, 3 per world (unlimited in Zen, disabled in Hardcore).
- **Difficulty tiers** — Casual (worlds 1–16), Tricky (17–32), Expert (33–48, tighter click radius).
- **World map** — 48-world grid with per-world stars, tier badges and atlas progress.
- **Progress save** — stars, achievements, lifetime finds and sound setting persist in `localStorage`.
- **Generated sound** — WebAudio beeps/fanfare, zero audio files; confetti particle bursts on every find.
- **Dense canvas scenes** — ~94 seeded props per picture (landmarks, creatures, boats, lanterns,
  crystals…), season overlays (petals, leaves, snow), deterministic per world so every
  difference is stable and countable.
- **Keyboard + mouse** — click either picture; H hint, M map, G modes, ←/→ change world, 1–5 switch mode, Esc closes panels.
- **Fully offline** — one self-contained `game/index.html`, zero network requests, no external assets.

## Verify the numbers

```
node autotest.mjs        # counts worlds/differences/tricks/stars/achievements/modes from the game data
node main.ts             # emits dossier.json via vendor/makefun-game.ts
```

Open `game/index.html?autotest=1` in a browser to run the in-page autotest (counts + real click
logic), or just open `game/index.html` to play.

## Layout

- `game/index.html` — the whole game (inline CSS/JS, canvas rendering)
- `screenshots/` — 4 real renders: cover hunt, 48-world map, Timed Blitz, modes & achievements
- `main.ts` + `vendor/makefun-game.ts` — make.fun dossier program (vendor file unchanged from the kit)
- `autotest.mjs` — content counter / verifier
