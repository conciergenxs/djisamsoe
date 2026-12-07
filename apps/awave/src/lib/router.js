import { prefersReducedMotion, announce } from './dom.js';
import { strip } from './base.js';

/**
 * Small History-API router.
 * Pages export `render(ctx)` → { title, html, mount?(root, ctx) → cleanup? }.
 * Restores scroll on back/forward and moves focus to <main> on navigation.
 * A link that only changes the query string of the page already open (tabs,
 * topic filters) calls the page's `update(ctx)` when it has one, so the page
 * keeps its scroll position and focus.
 */

let routes = [];
const current = { cleanup: null, update: null, path: null };
let firstRender = true;
let navId = 0;
const after = [];

const compile = (path) => {
  const keys = [];
  if (path === '*') return { re: /(?!)/, keys };
  const re = new RegExp('^' + path.replace(/\/:([a-z]+)/gi, (_, k) => { keys.push(k); return '/([^/]+)'; }) + '/?$');
  return { re, keys };
};

export const defineRoutes = (list) => { routes = list.map((r) => ({ ...r, ...compile(r.path) })); };
export const onAfterNavigate = (fn) => after.push(fn);

const match = (pathname) => {
  const path = strip(pathname);
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) return { route: r, params: Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
  }
  return { route: routes.find((r) => r.path === '*'), params: {} };
};

const context = (url, params) => ({ params, query: url.searchParams, hash: url.hash, path: strip(url.pathname) });

async function render({ restoreScroll = null } = {}) {
  const id = ++navId;
  const url = new URL(location.href);
  const { route, params } = match(url.pathname);
  const main = document.getElementById('main');
  const ctx = context(url, params);

  let view;
  try {
    view = await (await route.load()).render(ctx);
  } catch (err) {
    console.error(err);
    view = await (await routes.find((r) => r.path === '*').load()).render(ctx);
  }
  if (id !== navId) return;

  const swap = () => {
    current.cleanup?.();
    main.innerHTML = view.html.toString();
    document.title = view.title ? `${view.title} - A Wave - Amild.id` : 'A Wave - Amild.id';
    const handle = view.mount?.(main, ctx) || null;
    current.cleanup = typeof handle === 'function' ? handle : handle?.cleanup || null;
    current.update = handle?.update || null;
    current.path = url.pathname;
    window.scrollTo({ top: restoreScroll ?? 0, behavior: 'instant' });
  };

  if (!firstRender && document.startViewTransition && !prefersReducedMotion()) {
    await document.startViewTransition(swap).updateCallbackDone.catch(() => {});
  } else swap();

  if (!firstRender && restoreScroll == null) main.focus({ preventScroll: true });
  firstRender = false;
  announce(view.title || 'A Wave');
  after.forEach((fn) => fn(ctx));
}

export const navigate = (href, { replace = false } = {}) => {
  const url = new URL(href, location.href);
  if (url.origin !== location.origin) { location.href = href; return; }
  // Same page, new query: let the page update itself in place.
  if (url.pathname === location.pathname && current.update) {
    history.replaceState({ ...(history.state || {}) }, '', url);
    current.update(context(url, match(url.pathname).params));
    return;
  }
  history.replaceState({ ...(history.state || {}), scrollY: window.scrollY }, '');
  // Remember where this page was opened from, for its back link.
  history[replace ? 'replaceState' : 'pushState']({ from: location.pathname + location.search }, '', url);
  render();
};

export const startRouter = () => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.dataset.external != null) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || a.getAttribute('href').startsWith('#')) return;
    e.preventDefault();
    // A back link to the page this one was opened from steps back through
    // history, so that page comes back where it was scrolled to. Opened
    // directly, it goes to its parent as a fresh page.
    if (a.hasAttribute('data-back') && history.state?.from === url.pathname + url.search) { history.back(); return; }
    navigate(url.href);
  });
  window.addEventListener('popstate', () => {
    const url = new URL(location.href);
    if (url.pathname === current.path && current.update) { current.update(context(url, match(url.pathname).params)); return; }
    render({ restoreScroll: history.state?.scrollY ?? 0 });
  });
  render();
};
