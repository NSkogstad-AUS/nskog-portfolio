// The standalone build stays untouched; this adapter supplies its card preview and embed lifecycle.
const mode = new URLSearchParams(location.search).get('embed');
if (window.parent !== window && (mode === 'preview' || mode === 'play')) {
  const send = (type, extra = {}) => parent.postMessage({ type, ...extra }, location.origin);
  if (mode === 'preview') {
    const style = document.createElement('style');
    style.textContent = 'body > :not(#scene) { display: none !important; }';
    document.head.append(style);
  }
  const deadline = performance.now() + 40_000;
  function waitForScene() {
    const game = window.__game;
    if (!game) {
      const error = document.getElementById('progress-label')?.textContent?.includes('could not start');
      if (error || performance.now() > deadline) { send('drive-error'); return; }
      requestAnimationFrame(waitForScene);
      return;
    }
    if (mode === 'preview') {
      // Read the drawing buffer immediately after a render, before WebGL clears it.
      requestAnimationFrame(() => {
        try {
          game.view.render();
          const image = document.getElementById('scene').toDataURL('image/webp', 0.85);
          send('drive-preview', { image });
        } catch { send('drive-error'); }
      });
    } else {
      send('drive-ready');
    }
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
