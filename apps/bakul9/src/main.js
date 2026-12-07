import { restoreDeepLink } from './lib/base.js';
import { defineRoutes, startRouter, onAfterNavigate, onBeforeNavigate } from './lib/router.js';
import { initMotion, resetScrollEffects } from './lib/motion.js';
import { settleImages } from './lib/image.js';
import { initSmoothScroll } from './lib/smooth-scroll.js';
import { renderHeader, renderFooter, mountOverlays, markActiveNav, playIntro } from './components/chrome.js';

restoreDeepLink();
document.documentElement.classList.add('js');
initSmoothScroll();

defineRoutes([
  { path: '/', load: () => import('./pages/home.js') },
  { path: '/panduan', load: () => import('./pages/guide.js') },
  { path: '/koleksi/:id', load: () => import('./pages/collection.js') },
  { path: '/tempat/:slug', load: () => import('./pages/restaurant.js') },
  { path: '/cerita', load: () => import('./pages/stories.js') },
  { path: '/cerita/:slug', load: () => import('./pages/story.js') },
  { path: '/tentang', load: () => import('./pages/about.js') },
  { path: '/bantuan', load: () => import('./pages/help.js') },
  { path: '/ketentuan', load: () => import('./pages/terms.js') },
  { path: '*', load: () => import('./pages/not-found.js') },
]);

renderHeader();
renderFooter();
const overlays = mountOverlays();
playIntro();

onBeforeNavigate(() => {
  resetScrollEffects();
  overlays.closeAll();
});

onAfterNavigate(({ path }) => {
  const main = document.getElementById('main');
  markActiveNav(path);
  settleImages(main);
  settleImages(document.getElementById('site-footer'));
  initMotion(main);
  initMotion(document.getElementById('site-footer'));
});

// Remember scroll position for back/forward.
let t;
window.addEventListener('scroll', () => {
  clearTimeout(t);
  t = setTimeout(() => history.replaceState({ ...(history.state || {}), scrollY: window.scrollY }, ''), 120);
}, { passive: true });

// Fade in any image inserted later (drawer, filtered results).
new MutationObserver((muts) => {
  muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) settleImages(n.parentElement || n); }));
}).observe(document.body, { childList: true, subtree: true });

startRouter();
