// All YouTube-specific selectors live here. If YouTube changes its markup,
// this is the only file you should need to edit.
window.YTAS = window.YTAS || {};

window.YTAS.SELECTORS = {
  // The video player container (checked in order). No 'body' fallback on purpose.
  player: ['#movie_player', '.html5-video-player'],

  // Classes added to the player while an ad is showing
  adClasses: ['ad-showing', 'ad-interrupting'],

  // Present while the newer ad overlay is rendered
  adOverlay: '.ytp-ad-player-overlay-layout, .ytp-ad-player-overlay',

  // Skip Ad buttons. Searched ONLY inside the player while an ad is showing.
  // Do NOT add generic patterns like button[aria-label*="Skip"]: they match
  // YouTube's "Skip navigation" link on the page.
  skipButton: [
    '.ytp-skip-ad-button',
    '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button',
    '.ytp-ad-skip-button-container button',
    'button[id^="skip-button"]'
  ]
};