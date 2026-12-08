// Check loop + navigation handling. Uses core.js and platform.js.
(function (ns) {
  const DEBUG = true; // set to false when everything works
  const CHECK_INTERVAL_MS = 300;

  let enabled = true;
  let checkTimer = null;
  let wasAdShowing = false;

  function log(...args) {
    if (DEBUG) console.log('[YTAS]', ...args);
  }

  function check() {
    try {
      if (!enabled) return;

      const player = ns.core.findPlayer();
      if (!player) return;

      if (!ns.core.isAdShowing(player)) {
        // Ad just ended: reset so the next ad can be handled
        if (wasAdShowing) {
          wasAdShowing = false;
          ns.core.resetState();
          log('ad ended, state reset');
        }
        return; // no ad -> do nothing (this is what protects the page)
      }

      if (!wasAdShowing) {
        wasAdShowing = true;
        log('ad detected');
      }

      const el = ns.core.tryClick(player);
      if (el) {
        log('clicked ->', el.tagName, '| id=' + el.id, '| class=' + String(el.className));
        ns.platform.incrementSkipCount();
      }
    } catch (e) {
      log('check error', e);
    }
  }

  function startLoop() {
    if (checkTimer) return;
    checkTimer = setInterval(check, CHECK_INTERVAL_MS);
    log('check loop started');
  }

  function init() {
    ns.platform.getEnabled((value) => {
      enabled = value;
      startLoop();
    });
    ns.platform.onEnabledChange((value) => {
      enabled = value;
    });

    // YouTube navigates between videos without reloading the page
    document.addEventListener('yt-navigate-finish', () => {
      log('navigation finished');
      startLoop();
    });

    startLoop();
  }

  init();
})((window.YTAS = window.YTAS || {}));