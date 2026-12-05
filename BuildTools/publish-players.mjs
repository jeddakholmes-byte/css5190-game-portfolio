import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { projects } from './projects.mjs';

const root = new URL('../docs/', import.meta.url);
const numbers = process.argv.slice(2);
if (numbers.some((number) => !projects.some((project) => project.number === number))) {
  throw new Error('Use assignment numbers 01 through 05.');
}

for (const project of projects.filter(({ number }) => !numbers.length || numbers.includes(number))) {
  const { slug, title, controls, number } = project;
  const folder = new URL(`games/${slug}/`, root);
  const output = new URL('Build/', folder);
  const files = await readdir(output);
  const resource = async (suffix) => {
    const matches = files.filter((file) => file.endsWith(suffix));
    if (matches.length !== 1) {
      throw new Error(`${title} needs one non-empty ${suffix} build file.`);
    }
    const artifact = await readFile(new URL(matches[0], output));
    if (!artifact.length) throw new Error(`${title}: ${matches[0]} is empty.`);
    const version = createHash('sha256').update(artifact).digest('hex').slice(0, 16);
    return `Build/${matches[0]}?v=${version}`;
  };

  const config = {
    loaderUrl: await resource('.loader.js'),
    dataUrl: await resource('.data.unityweb'),
    frameworkUrl: await resource('.framework.js.unityweb'),
    codeUrl: await resource('.wasm.unityweb'),
    streamingAssetsUrl: 'StreamingAssets',
    companyName: 'CSS5190',
    productName: title,
    productVersion: '1.0',
    devicePixelRatio: 1,
  };

  await writeFile(new URL('player-config.json', folder), JSON.stringify(config, null, 2) + '\n');
  await writeFile(new URL('index.html', folder), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Play ${title} | CSS5190</title>
  <link rel="icon" href="../../assets/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../../assets/style.css">
  <link rel="stylesheet" href="../../assets/player.css">
  <script defer src="../../assets/player.js"></script>
</head>
<body class="player-page">
  <header class="site-header wrap"><a class="wordmark" href="../../"><span class="mark" aria-hidden="true">✦</span> CSS5190 <span class="wordmark-sub">/ Game portfolio</span></a><nav aria-label="Player navigation"><a class="button button-quiet" href="../../"><span aria-hidden="true">←</span> Back to portfolio</a><a href="../../work/${slug}/">Assignment details</a></nav></header>
  <main class="wrap player-main">
    <div class="player-heading"><div><p class="eyebrow">Assignment ${number}</p><h1>${title}</h1></div><a href="../../work/${slug}/#recording">Watch recording${project.part ? ' · Part 1' : ''}</a></div>
    <div class="screen" id="screen">
      <canvas id="game" tabindex="0" aria-label="${title} game" hidden></canvas>
      <div class="splash" id="splash">
        <img src="../../media/${slug}.jpg" alt="" width="1600" height="900">
        <div class="splash-content">
          <button class="button button-primary" id="start">Launch game <span aria-hidden="true">▶</span></button>
          <p id="status" role="status"></p>
          <progress id="progress" aria-label="Game loading progress" max="1" value="0" hidden></progress>
        </div>
      </div>
    </div>
    <div class="player-tools"><p>${controls}</p><button class="button button-quiet" id="fullscreen" disabled>Fullscreen</button></div>
    <noscript><p>JavaScript is required to run the playable build. <a href="../../work/${slug}/#recording">Watch the recording.</a></p></noscript>
  </main>
</body>
</html>
`);
}
