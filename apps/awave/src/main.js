import { restoreDeepLink } from './lib/base.js';
import { defineRoutes, startRouter, onAfterNavigate } from './lib/router.js';
import { renderHeader, renderFooter, renderFixed } from './components/chrome.js';
import { mountPlayer } from './components/player-bar.js';
import { mountWatch } from './components/watch.js';
import { initSmoothScroll } from './lib/smooth.js';

restoreDeepLink();
document.documentElement.classList.add('js');

defineRoutes([
  { path: '/', load: () => import('./pages/home.js') },
  { path: '/podcast', load: () => import('./pages/library.js') },
  { path: '/playlist', load: () => import('./pages/library.js') },
  { path: '/:channel', load: () => import('./pages/channel.js') },
  { path: '*', load: () => import('./pages/not-found.js') },
]);

renderHeader();
renderFooter();
renderFixed();
mountPlayer();
mountWatch();
initSmoothScroll();

onAfterNavigate(() => document.dispatchEvent(new CustomEvent('awave:sync')));

startRouter();
