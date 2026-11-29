// Pure DOM logic. No chrome.* calls here, so any platform can reuse it.
(function (ns) {
  const S = ns.SELECTORS;
  let clicked = new WeakSet();

  function findPlayer() {
    for (const sel of S.player) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function isAdShowing(player) {
    return !!player && player.classList.contains(S.adShowingClass);
  }

  function isClickable(el) {
    if (!el || el.disabled) return false;
    if (el.closest('[aria-hidden="true"]')) return false;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  // Returns the first visible, enabled, not-yet-clicked skip button
  function findSkipButton(root) {
    for (const sel of S.skipButton) {
      const nodes = root.querySelectorAll(sel);
      for (const el of nodes) {
        if (!clicked.has(el) && isClickable(el)) return el;
      }
    }
    return null;
  }

  function tryClick(root) {
    const btn = findSkipButton(root);
    if (!btn) return false;
    clicked.add(btn);
    btn.click();
    return true;
  }

  // Call when an ad ends so the next ad can be handled
  function resetState() {
    clicked = new WeakSet();
  }

  ns.core = { findPlayer, isAdShowing, isClickable, findSkipButton, tryClick, resetState };
})((window.YTAS = window.YTAS || {}));