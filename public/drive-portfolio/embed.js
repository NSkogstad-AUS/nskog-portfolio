// The standalone build stays untouched; this adapter supplies its embed lifecycle.
const mode = new URLSearchParams(location.search).get('embed');
if (window.parent !== window && mode === 'play') {
  const send = (type, extra = {}) => parent.postMessage({ type, ...extra }, location.origin);
  const deadline = performance.now() + 40_000;
  function waitForScene() {
    const game = window.__game;
    if (!game) {
      const error = document.getElementById('progress-label')?.textContent?.includes('could not start');
      if (error || performance.now() > deadline) { send('drive-error'); return; }
      requestAnimationFrame(waitForScene);
      return;
    }
    send('drive-ready');
  }
  requestAnimationFrame(waitForScene);
  addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); send('drive-close'); }
  });
  addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== parent) return;
    if (event.data?.type === 'drive-pause') {
      window.__game?.input.disable();
      window.__game?.audio.setPaused(true);
    }
  });
}
