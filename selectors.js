// All YouTube-specific selectors live here. If YouTube changes its markup,
// this is the only file you should need to edit.
window.YTAS = window.YTAS || {};

window.YTAS.SELECTORS = {
  // The video player container (checked in order)
  player: ['#movie_player', '.html5-video-player'],

  // Classes added to the player while an ad is showing
  adClasses: ['ad-showing', 'ad-interrupting'],

  // Present while the newer ad overlay is rendered
  adOverlay: '.ytp-ad-player-overlay-layout, .ytp-ad-player-overlay',

  // Candidate Skip Ad buttons, specific first, broad patterns last.
  // The new YouTube UI uses ids like "skip-button:2" and classes with "skip".
  skipButton: [
    '.ytp-skip-ad-button',
    '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button',
    '.ytp-ad-skip-button-container button',
    '[id^="skip-button"]',
    'button[class*="skip-button"]',
    '[class*="skip-ad"] button',
    '[class*="skip-button"]'
  ]
};