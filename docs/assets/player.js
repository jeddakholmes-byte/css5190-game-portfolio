const canvas = document.querySelector('#game');
const screen = document.querySelector('#screen');
const splash = document.querySelector('#splash');
const start = document.querySelector('#start');
const status = document.querySelector('#status');
const progress = document.querySelector('#progress');
const fullscreen = document.querySelector('#fullscreen');

// Unity's native loader does not handle rejected pointer-lock promises.
if (canvas.requestPointerLock) {
  const requestPointerLock = canvas.requestPointerLock.bind(canvas);
  canvas.requestPointerLock = (...options) => {
    const request = requestPointerLock(...options);
    request?.catch((error) => {
      if (!['WrongDocumentError', 'NotAllowedError', 'SecurityError'].includes(error.name)) {
        console.warn('Pointer lock failed.', error);
      }
    });
    return request;
  };
}

async function loadScript(url) {
  const script = document.createElement('script');
  script.src = url;
  await new Promise((resolve, reject) => {
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}

start.addEventListener('click', async () => {
  start.hidden = true;
  canvas.hidden = false;
  status.textContent = 'Loading Unity…';
  progress.hidden = false;
  try {
    const response = await fetch('player-config.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Player configuration: ${response.status}`);
    const { loaderUrl, ...config } = await response.json();
    if (!window.createUnityInstance) await loadScript(loaderUrl);
    await window.createUnityInstance(canvas, config, (value) => { progress.value = value; });
    splash.hidden = true;
    fullscreen.disabled = !screen.requestFullscreen;
    canvas.focus();
  } catch (error) {
    console.error(error);
    canvas.hidden = true;
    progress.hidden = true;
    status.textContent = 'The game could not start. Try again or open the recording above.';
    start.textContent = 'Try again';
    start.hidden = false;
    start.focus();
  }
});

fullscreen.addEventListener('click', () => {
  screen.requestFullscreen().then(() => canvas.focus()).catch(console.warn);
});
