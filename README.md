# Game Your Psychology

Qiu Chaowei’s photography games and five Unity assignments for CSS5190 at CUHK-Shenzhen, Fall 2026.

[Open the public portfolio](https://jeddakholmes-byte.github.io/css5190-game-portfolio/)

## The Distant Rail · 遥望之轨

[Play 8.2](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/) · [Source and controls](DistantRail/README.md)

Chen Yuan, 42, dispatches repair crews. His mother has Alzheimer’s. She wants to stay in her own home and has agreed to a camera on a ceiling rail. For eight days, balance work calls with alerts from home and decide when to ask your sister for help.

下午四点半，妈打来电话，说要去校门口接你。你今年四十二，手上还有几张维修单没排完。

8.2 重写了八天的对话，也给回家的六道题补上了线索。先和妈妈约好什么时候开相机。第一天给七间屋各拍一张。第二天起，按 Q 对照照片，找出家里的变化。手机响了按 P，可以回电话、看消息、查工单，也可以帮姐姐拍张照。

[8.2 更新与操作](DistantRail/v8.2/README.md) · [实测报告，含剧透](DistantRail/v8.2/QA.md) · [素材说明](DistantRail/v8.2/ASSETS.md)

[![遥望之轨 · 姐姐来电](docs/media/distant-rail.jpg)](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/distant-rail/)

## Put the Moon in the Cup

[Play Put the Moon in the Cup](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/moon-in-the-cup/), a browser-based 3D camera puzzle for ages 6–8. The [Chinese design report](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/moon-in-the-cup/design-report.pdf) is available alongside the game.

## Unity assignments

| Assignment | Project | Browser build |
| --- | --- | --- |
| 01 | Simple Interactive 3D Scene | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/simple-interactive-3d-scene/) |
| 02 | Orbital Greenhouse | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/orbital-greenhouse/) |
| 03 | Afterlight Lantern Garden | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/afterlight-lantern-garden/) |
| 04 | EVA Blackout | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/eva-blackout/) |
| 05 | The Last Signal | [Play](https://jeddakholmes-byte.github.io/css5190-game-portfolio/games/the-last-signal/) |

Each assignment page includes the recorded demo, play instructions, and asset credits. Assignment 05 includes the Part 1 recording.

## Preview and rebuild

GitHub Pages serves `docs/` from `main`. To preview locally, run `python -m http.server 8765 --bind 127.0.0.1 --directory docs` and open `http://127.0.0.1:8765/` in a browser.

Run `npm run web` in `DistantRail/v8.2`. It verifies the standalone build byte for byte, refreshes the portfolio cover and homepage and checks the versioned links. Keep the large standalone HTML local.

Run `node BuildTools/build-site.mjs` after editing the portfolio copy or project information. Run `node BuildTools/publish-players.mjs` after replacing the Unity builds. The player wrapper expects standard Unity WebGL release artifacts built with Brotli and decompression fallback.

`BuildTools/Build-Web.ps1` builds copies of the course projects with Unity 6000.6.1f1 and Web Build Support. Supply `-Editor` and `-AssignmentsDirectory` to build from an extracted source backup on another Windows computer. For the original workspace layout, pass `-Assignment01Project` if the first assignment’s Unity project is stored separately.

## Asset credits

Some artwork, music, models, and other assets came from online or third-party sources. Rights remain with their respective holders. See [the portfolio's asset credits](https://jeddakholmes-byte.github.io/css5190-game-portfolio/#credits) for individual credits and source links.
