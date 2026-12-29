import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { projects } from './projects.mjs';

const root = new URL('../docs/', import.meta.url);
const styleVersion = createHash('sha256').update((await readFile(new URL('assets/style.css', root),'utf8')).replaceAll('\r\n','\n')).digest('hex').slice(0, 16);
const siteName = 'Game Your Psychology';
const repo = 'https://github.com/jeddakholmes-byte/css5190-game-portfolio';
const creditText = 'Some artwork, music, models, and other assets came from online or third-party sources. Copyright and other rights remain with their respective holders. This portfolio presents the coursework and its playable builds for educational display.';

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const links = (entries = []) => entries.map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('');
const projectUrl = (project) => `work/${project.slug}/`;
const playUrl = (project) => `games/${project.slug}/`;
const preview = (project, base = '') => `<img src="${base}media/${project.slug}.jpg" alt="${escape(project.imageAlt)}" width="1600" height="900" loading="lazy">`;
const play = (project, base = '', style = 'button button-primary') => `<a class="${style}" href="${base}${playUrl(project)}" aria-label="Play ${escape(project.title)} in browser">Play in browser <span aria-hidden="true">▶</span></a>`;

function page({ title, description, base = '', body }) {
  const home = base || './';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f3f3eb">
  <title>${escape(title)}</title>
  <link rel="icon" href="${base}assets/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}assets/style.css?v=${styleVersion}">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header wrap">
    <a class="wordmark" href="${home}"><span class="mark" aria-hidden="true">✦</span> CSS5190 <span class="wordmark-sub">/ Game portfolio</span></a>
    <nav aria-label="Main navigation"><a href="${base}#assignments">Assignments</a><a href="${base}#credits">Credits</a></nav>
  </header>
  ${body}
  <footer class="site-footer wrap"><p>CSS5190 · Fall 2026 · CUHK-Shenzhen</p><a href="${repo}">GitHub repository</a></footer>
</body>
</html>
`;
}

function tile(project) {
  return `<article class="tile" id="a${project.number}">
    <a class="tile-image" href="${projectUrl(project)}" aria-label="View ${escape(project.title)}">${preview(project)}</a>
    <div class="tile-body">
      <p class="eyebrow"><span>A${project.number}</span> ${project.category}</p>
      <h3><a href="${projectUrl(project)}">${escape(project.title)}</a></h3>
      <p class="summary">${escape(project.summary)}</p>
      <div class="actions">${play(project)}<a class="button button-quiet" href="${projectUrl(project)}#recording" aria-label="Watch ${escape(project.title)} recording">Watch recording</a></div>
    </div>
  </article>`;
}

const moonGame = {
  title: 'Put the Moon in the Cup',
  path: 'games/moon-in-the-cup/',
  image: 'media/moon-in-the-cup.jpg',
};
// The public game, portfolio and credits must point at one edition.
const rail = JSON.parse(await readFile(new URL('games/distant-rail/edition.json', root), 'utf8'));
if (!/^v\d+\.\d+(?:\.\d+)?$/.test(rail.version)) throw Error('Unexpected Distant Rail edition');
const railVersion = rail.version.slice(1);
const railPath = 'DistantRail/' + rail.version;
const home = page({
  title: `${siteName} | CSS5190 Portfolio`,
  description: 'The Distant Rail, Put the Moon in the Cup and five Unity games by Qiu Chaowei.',
  body: `<main id="main" class="wrap">
    <section class="hero" id="rail" style="padding-block:clamp(2.4rem,4.7vw,4.8rem)" aria-labelledby="title">
      <div class="hero-copy">
        <p class="eyebrow hero-eyebrow"><span lang="zh-CN">遥望之轨</span> · Version ${railVersion} · Qiu Chaowei</p>
        <h1 id="title" style="font-size:clamp(3.25rem,7vw,7rem)">The Distant<br><em>Rail.</em></h1>
        <p class="lede">Your sister took time off work twice last week to find Mum’s keys. You promised to take a turn. Can you get away from the repair shop in time for dinner on Monday?</p>
        <p>Mum has Alzheimer’s and wants to live at home. She switches on the camera when she wants you to look in. Compare photos of her seven rooms, answer family calls and dispatch repairs from the same phone.</p>
        <div class="actions" style="margin-block:1.35rem .85rem"><a class="button button-primary" href="games/distant-rail/">Play The Distant Rail <span aria-hidden="true">▶</span></a><a class="button button-quiet" href="${repo}/tree/main/${railPath}">How to play</a></div>
        <p style="font-size:.88rem;color:var(--muted)">Desktop · WebGL 2 · 中文 / English · P opens the phone</p>
      </div>
      <a href="games/distant-rail/" aria-label="Play The Distant Rail"><img src="media/distant-rail.jpg?v=${rail.sha256.slice(0, 12)}" alt="Yuan’s sister calls while he checks Mum’s living room through the rail camera" width="1366" height="768" style="width:100%;height:auto" fetchpriority="high"></a>
    </section>
    <section class="hero" id="moon" style="border-top:1px solid var(--line)" aria-labelledby="moon-title">
      <div class="hero-copy">
        <p class="eyebrow hero-eyebrow">3D camera puzzle <span>·</span> Ages 6–8</p>
        <h2 id="moon-title">${moonGame.title}</h2>
        <p class="lede">Move the camera to catch the moon in a teacup, then turn four magical snapshots into a postcard.</p>
        <div class="actions" style="margin-bottom:1rem"><a class="button button-primary" href="${moonGame.path}">Play Put the Moon in the Cup <span aria-hidden="true">▶</span></a><a class="button button-quiet" href="${moonGame.path}design-report.pdf" lang="zh-CN">设计报告（PDF）</a></div>
        <p><a href="#assignments">Explore the five Unity assignments</a></p>
      </div>
      <a class="hero-image" href="${moonGame.path}" aria-label="Play ${moonGame.title}">
        <img src="${moonGame.image}" alt="A glowing moon rests in a porcelain teacup against a deep blue sky" width="960" height="720" loading="lazy">
        <span class="hero-caption"><strong>${moonGame.title}</strong><small>3D camera puzzle</small></span>
      </a>
    </section>
    <section class="projects" id="assignments" aria-labelledby="work-title">
      <div class="section-head"><h2 id="work-title">The assignments</h2><p>Play the Unity builds or watch the recorded demos.</p></div>
      <div class="project-grid">${projects.map(tile).join('\n')}</div>
    </section>
    <section class="credits" id="credits" aria-labelledby="credits-title">
      <div><h2 id="credits-title">Asset credits</h2><p>${creditText}</p></div>
      <ul>${links([...projects.map((project) => [project.title, `${projectUrl(project)}#credits`]), ['The Distant Rail · materials and models', `${repo}/blob/main/${railPath}/ASSETS.md`], ['TripoSR · cloud and tree', `${moonGame.path}TripoSR-LICENSE.txt`]])}</ul>
    </section>
  </main>`,
});

await writeFile(new URL('index.html', root), home);

if (!process.argv.includes('--home-only')) for (const [index, project] of projects.entries()) {
  const base = '../../';
  const video = `assignment-${project.number}${project.part ? '-part-1' : ''}.mp4`;
  const next = projects[index + 1] ?? projects[0];
  const folder = new URL(projectUrl(project), root);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), page({
    title: `${project.title} | CSS5190`, description: project.summary, base,
    body: `<main id="main" class="wrap detail">
      <a class="back" href="${base}">Back to portfolio</a>
      <div class="detail-heading">
        <div><p class="eyebrow"><span>A${project.number}</span> ${project.category}</p><h1>${escape(project.title)}</h1><p class="lede">${escape(project.summary)}</p></div>
        <div class="control-card"><h2>How to play</h2><p>${escape(project.controls)}</p><p class="muted">For the best experience, play on a desktop browser.</p>${play(project, base)}</div>
      </div>
      <section id="recording" class="recording" aria-labelledby="recording-heading">
        <div class="section-head"><h2 id="recording-heading">Recorded demo${project.part ? ' · Part 1' : ''}</h2><a href="${base}media/${video}">Open MP4</a></div>
        <video controls playsinline preload="none" poster="${base}media/${project.slug}.jpg" aria-label="${escape(project.title)} recorded demo${project.part ? ', Part 1' : ''}">
          <source src="${base}media/${video}" type="video/mp4">
          <a href="${base}media/${video}">Open the MP4 recording</a>
        </video>
      </section>
      <section class="credits detail-credits" id="credits" aria-labelledby="credits-title"><div><h2 id="credits-title">Asset credits</h2><p>${escape(project.credits)}</p></div>${project.sources ? `<ul>${links(project.sources)}</ul>` : ''}</section>
      <a class="next-project" href="${base}${projectUrl(next)}"><span class="eyebrow">Next assignment · A${next.number}</span><strong>${escape(next.title)}</strong></a>
    </main>`,
  }));
}
