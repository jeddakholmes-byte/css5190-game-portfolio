# The Distant Rail
Open The-Distant-Rail.html directly in desktop Chrome with WebGL 2. No server, network or microphone access is required. To rebuild with Node 22.12+ run `npm install` then `npm run build`. Vite transpiles TypeScript and bundles Three.js and the game into one HTML file.

The 54 scenarios adapt the supplied design document. Dialogue and outcomes are fictional. The simulation is not a clinical guide. Each round lasts 100 game seconds. Events arrive at 0, 25 and sometimes 55 seconds. Skipping counts active hazards as missed. Trust begins at 50 and the reunion requires 60. A wrong corridor choice consumes one shield.

Use Space to advance to the next scheduled scan. After all events have spawned, Space opens the notebook. The initial 26-event schedule can be checked with `node check.mjs` on Node 24. This exercises scheduling only. The prototype shares poses, props and sounds between events. Some events rely on labels and dialogue. Endings use text over the apartment. No performance target is certified.

[Title screen](preview.jpg)
