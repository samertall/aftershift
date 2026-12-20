# NIGHT RELAY

**An original neon energy-courier arcade — project by Samer Tallauze.**

[▶ PLAY NIGHT RELAY](https://aftershift-beryl.vercel.app) · [GitHub](https://github.com/samertall/aftershift) · [Vercel project](https://vercel.com/samertalls-projects/aftershift)

## The midnight grid needs you

Drive a luminous highway and collect energy cores to keep the city alive. Build a combo, weave around barriers and use charged boosts to maximize your score. The world, vehicle, UI, music-free sound effects and mechanics are generated from original code; there are no third-party game assets or runtime dependencies.

### Game modes

| Mode | Objective |
| --- | --- |
| Dispatch | Collect as many relays and points as possible in 75 seconds. |
| Endurance | Survive as long as your hull holds out. |
| Night cruise | Explore without hazards or a countdown. |

### How to drive

| Control | Action |
| --- | --- |
| Left / right arrows or A / D | Switch lanes |
| Up / down arrows or W / S | Throttle / brake |
| Space | Boost (uses energy) |
| Esc | Pause / resume |
| On-screen buttons | Touch controls |

- Cyan cores restore battery energy and raise the score multiplier.
- Red barriers damage the hull and reset the multiplier.
- The car cruises automatically.
- Personal records are saved locally in the browser by game mode, with no accounts or analytics.
- Sound is optional and starts muted.

## Technology

- HTML5 Canvas 2D with procedural perspective rendering, skyline, highway lights and vehicle art
- Vanilla JavaScript with requestAnimationFrame
- Responsive CSS, accessible controls and reduced-motion-aware idle animation
- Web Audio for optional synthesized effects
- Zero dependencies, zero setup, zero backend

## Run locally

Open `index.html` in a modern browser, or serve the repository:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. To execute the dependency-free logic tests:

```sh
node test.cjs
```

## Deployment

Production: [aftershift-beryl.vercel.app](https://aftershift-beryl.vercel.app)

The static game is deployed from [samertall/aftershift](https://github.com/samertall/aftershift) in Samer's Vercel team. The repository intentionally keeps its original destination name, while the published game uses the distinct Night Relay identity.

## Credits

Project owner and publisher: **[Samer Tallauze](https://github.com/samertall)**.

Night Relay was developed as original work for this repository, with AI-assisted implementation. It is not a fork or a clone of another game and does not reuse third-party game code, art, music, characters, or levels.
