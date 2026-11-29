// All YouTube-specific selectors live here. If YouTube changes its markup,
// this is the only file should need to edit.
window.YTAS = window.YTAS || {};

window.YTAS.SELECTORS = {
  // The video player container (checked in order)
  player: ['#movie_player', '.html5-video-player'],

  // Class added to the player while an ad is showing
  adShowingClass: 'ad-showing',

  // Candidate Skip Ad buttons (verify in DevTools on a live ad)
  skipButton: [
    '.ytp-skip-ad-button',
    '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button',
    '.ytp-ad-skip-button-container button'
  ]
};