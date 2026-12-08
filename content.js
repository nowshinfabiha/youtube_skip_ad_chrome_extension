// Observer setup + navigation handling. Uses core.js and platform.js.
(function (ns) {
  const DEBUG = false; // set true while developing
  const FALLBACK_INTERVAL_MS = 700;
  const CHECK_DELAY_MS = 50;
  const ATTACH_RETRY_MS = 500;
  const ATTACH_MAX_TRIES = 30;

  let enabled = true;
  let observer = null;
  let player = null;
  let fallbackTimer = null;
  let checkQueued = false;
  let attachTimer = null;

  function log(...args) {
    if (DEBUG) console.log('[YTAS]', ...args);
  }

  function startFallback() {
    if (fallbackTimer) return;
    fallbackTimer = setInterval(queueCheck, FALLBACK_INTERVAL_MS);
  }

  function stopFallback() {
    if (!fallbackTimer) return;
    clearInterval(fallbackTimer);
    fallbackTimer = null;
  }

  function cleanup() {
    if (observer) observer.disconnect();
    observer = null;
    player = null;
    stopFallback();
    clearTimeout(attachTimer);
    log('cleaned up');
  }

  function check() {
    checkQueued = false;
    try {
      if (!ns.platform.isContextValid()) {
        cleanup(); // extension reloaded or disabled
        return;
      }
      if (!enabled || !player) return;

      // Always look for the button (cheap), don't depend only on the ad class
      const clickedEl = ns.core.tryClick(player);
      if (clickedEl) {
        log('skip button clicked ->', clickedEl.tagName, '| id=' + clickedEl.id, '| class=' + String(clickedEl.className));
        ns.platform.incrementSkipCount();
      }

      if (ns.core.isAdShowing(player)) {
        startFallback();
      } else {
        stopFallback();
        ns.core.resetState();
      }
    } catch (e) {
      log('check error', e); // never break the page
    }
  }

  // Many mutations in a row -> only one check
  function queueCheck() {
    if (checkQueued) return;
    checkQueued = true;
    setTimeout(check, CHECK_DELAY_MS);
  }

  function attach(tries) {
    clearTimeout(attachTimer);
    try {
      const found = ns.core.findPlayer();
      if (!found) {
        if (tries < ATTACH_MAX_TRIES) {
          attachTimer = setTimeout(() => attach(tries + 1), ATTACH_RETRY_MS);
        }
        return;
      }
      if (found === player && observer) return; // already attached

      if (observer) observer.disconnect(); // avoid leaking observers
      stopFallback();

      player = found;
      observer = new MutationObserver(queueCheck);
      observer.observe(player, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'hidden', 'disabled', 'aria-hidden']
      });
      log('observer attached');
      queueCheck();
    } catch (e) {
      log('attach error', e);
    }
  }

  function init() {
    ns.platform.getEnabled((value) => {
      enabled = value;
      attach(0);
    });
    ns.platform.onEnabledChange((value) => {
      enabled = value;
      if (value) queueCheck();
    });
    // YouTube navigates between videos without reloading the page
    document.addEventListener('yt-navigate-finish', () => attach(0));
  }

  init();
})((window.YTAS = window.YTAS || {}));
