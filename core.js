// Pure DOM logic. No chrome.* calls here, so any platform can reuse it.
(function (ns) {
  const S = ns.SELECTORS;
  const CLICK_COOLDOWN_MS = 1000;
  const MAX_ATTEMPTS_PER_AD = 3; // stop spamming if YouTube ignores the click
  const MIN_OPACITY = 0.9; // during the countdown the button is dimmed
  let lastClickAt = 0;
  let attempts = 0;

  function findPlayer() {
    for (const sel of S.player) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function isAdShowing(player) {
    if (!player) return false;
    for (const c of S.adClasses) {
      if (player.classList.contains(c)) return true;
    }
    return !!player.querySelector(S.adOverlay);
  }

  // Opacity of the element multiplied by all its ancestors up to root
  function effectiveOpacity(el, root) {
    let o = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const v = parseFloat(getComputedStyle(n).opacity);
      if (!isNaN(v)) o *= v;
      if (n === root) break;
    }
    return o;
  }

  function isClickable(el, root) {
    if (!el || el.disabled) return false;
    if (el.getAttribute('aria-disabled') === 'true') return false;
    if (/disabled/i.test(String(el.className || ''))) return false;
    if (el.closest('[aria-hidden="true"]')) return false;

    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    if (style.pointerEvents === 'none') return false;

    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;

    // Dimmed button = countdown still running
    return effectiveOpacity(el, root) >= MIN_OPACITY;
  }

  // First visible, fully enabled skip button INSIDE the player
  function findSkipButton(root) {
    if (!root) return null;
    for (const sel of S.skipButton) {
      const nodes = root.querySelectorAll(sel);
      for (const el of nodes) {
        if (isClickable(el, root)) return el;
      }
    }
    return null;
  }

  // Real <button> if possible
  function resolveTarget(found) {
    return found.closest('button') || found.querySelector('button') || found;
  }

  // Full pointer/mouse sequence at the element's center, like a real click.
  // The sequence already contains the 'click' event, so no extra el.click().
  function fireClick(el) {
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const base = {
      bubbles: true,
      cancelable: true,
      composed: true,
      view: window,
      clientX: x,
      clientY: y,
      screenX: x,
      screenY: y,
      button: 0
    };
    const steps = [
      ['pointerover', 0],
      ['mouseover', 0],
      ['pointerdown', 1],
      ['mousedown', 1],
      ['pointerup', 0],
      ['mouseup', 0],
      ['click', 0]
    ];
    for (const [type, buttons] of steps) {
      const init = Object.assign({ buttons }, base);
      const evt =
        type.startsWith('pointer') && typeof PointerEvent === 'function'
          ? new PointerEvent(type, Object.assign({ pointerId: 1, pointerType: 'mouse', isPrimary: true }, init))
          : new MouseEvent(type, init);
      el.dispatchEvent(evt);
    }
  }

  // Returns the clicked element, or null if nothing was clicked
  function tryClick(root) {
    const now = Date.now();
    if (now - lastClickAt < CLICK_COOLDOWN_MS) return null;
    if (attempts >= MAX_ATTEMPTS_PER_AD) return null;

    const found = findSkipButton(root);
    if (!found) return null;

    const target = resolveTarget(found);
    lastClickAt = now;
    attempts += 1;
    fireClick(target);
    return target;
  }

  // Call when an ad ends so the next ad can be handled immediately
  function resetState() {
    lastClickAt = 0;
    attempts = 0;
  }

  ns.core = { findPlayer, isAdShowing, isClickable, findSkipButton, tryClick, resetState };
})((window.YTAS = window.YTAS || {}));