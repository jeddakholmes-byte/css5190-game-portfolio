# Game Your Psychology

## The Distant Rail · Version archive

[Play 7.1](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/) · [Restore any of the thirteen editions](DistantRail/README.md) · [Current portfolio](https://github.com/jeddakholmes-byte/css5190-game-portfolio)

## CSS5190 assignments

Qiu Chaowei’s five Unity assignments for CSS5190 at CUHK-Shenzhen, Fall 2026.

[Open the public portfolio](https://jeddakholmes-byte.github.io/css5190-game-portfolio/)

| Assignment | Project | Browser build |
| --- | --- | --- |
| 01 | Simple Interactive 3D Scene | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/simple-interactive-3d-scene/) |
| 02 | Orbital Greenhouse | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/orbital-greenhouse/) |
| 03 | Afterlight Lantern Garden | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/afterlight-lantern-garden/) |
| 04 | EVA Blackout | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/eva-blackout/) |
| 05 | The Last Signal | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/the-last-signal/) |

[Play Put the Moon in the Cup](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/moon-in-the-cup/), a browser-based 3D camera puzzle for ages 6–8. The [Chinese design report](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/moon-in-the-cup/design-report.pdf) is available alongside the game.

Each assignment page includes the recorded demo, play instructions, and asset credits. Assignment 05 includes the Part 1 recording.

## Preview and rebuild

GitHub Pages serves `docs/` from `main`. To preview locally, run `python -m http.server 8765 --bind 127.0.0.1 --directory docs` and open `http://127.0.0.1:8765/` in a browser.

Run `node BuildTools/build-site.mjs` after editing the portfolio copy or project information. Run `node BuildTools/publish-players.mjs` after replacing the Unity builds. The player wrapper expects standard Unity WebGL release artifacts built with Brotli and decompression fallback.

`BuildTools/Build-Web.ps1` builds copies of the course projects with Unity 6000.6.1f1 and Web Build Support. Supply `-Editor` and `-AssignmentsDirectory` to build from an extracted source backup on another Windows computer. For the original workspace layout, pass `-Assignment01Project` if the first assignment’s Unity project is stored separately.

## Asset credits

Some artwork, music, models, and other assets came from online or third-party sources. Rights remain with their respective holders. See [the portfolio's asset credits](https://jeddakholmes-byte.github.io/css5190-game-portfolio/#credits) for individual credits and source links.
