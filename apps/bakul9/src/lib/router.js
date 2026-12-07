import { prefersReducedMotion, announce } from './dom.js';
import { strip } from './base.js';
import { jumpTo, scrollToEl } from './smooth-scroll.js';

/**
 * Small History-API router.
 * - Pages export `render(ctx)` → { title, html, theme?, mount?(root) → cleanup? }.
 * - Data loads before the DOM swap, so the swap itself can run inside a
 *   View Transition (progressive enhancement; plain swap elsewhere).
 * - Restores scroll on back/forward; moves focus to <main> on navigation.
 * - Each history entry remembers the in-app page it was opened from
 *   (state.from), handed to pages as ctx.from, so a back link can name and
 *   return to where the reader really came from. A back link either steps
 *   back through history to that page, or, with no such page, climbs to the
 *   natural parent with no "from" of its own, so back links never loop.
 */

let routes = [];
let current = { cleanup: null, path: null, search: null };
let firstRender = true;
let navId = 0;
const hooks = { before: [], after: [] };

const compile = (path) => {
  const keys = [];
  if (path === '*') return { re: /(?!)/, keys }; // fallback, never matched directly
  const re = new RegExp('^' + path.replace(/\/:([a-z]+)/gi, (_, k) => { keys.push(k); return '/([^/]+)'; }) + '/?$');
  return { re, keys };
};

export const defineRoutes = (list) => {
  routes = list.map((r) => ({ ...r, ...compile(r.path) }));
};

export const onBeforeNavigate = (fn) => hooks.before.push(fn);
export const onAfterNavigate = (fn) => hooks.after.push(fn);

const match = (pathname) => {
  const path = strip(pathname);
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) return { route: r, params: Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
  }
  return { route: routes.find((r) => r.path === '*'), params: {} };
};

const saveScroll = () => {
  const state = { ...(history.state || {}), scrollY: window.scrollY };
  history.replaceState(state, '');
};

const progress = (on) => document.documentElement.classList.toggle('is-loading', on);

async function render({ restoreScroll = null, transition = true } = {}) {
  const id = ++navId;
  const url = new URL(location.href);
  const { route, params } = match(url.pathname);
  const main = document.getElementById('main');
  const ctx = { params, query: url.searchParams, hash: url.hash, path: strip(url.pathname), from: history.state?.from ? strip(history.state.from) : null };

  hooks.before.forEach((fn) => fn(ctx));
  const slow = setTimeout(() => progress(true), 120);
  let view;
  try {
    const mod = await route.load();
    view = await mod.render(ctx);
  } catch (err) {
    console.error(err);
    const mod = await routes.find((r) => r.path === '*').load();
    view = await mod.render({ ...ctx, error: err });
  }
  clearTimeout(slow);
  progress(false);
  if (id !== navId) return; // a newer navigation won

  const swap = () => {
    current.cleanup?.();
    main.innerHTML = view.html.toString();
    document.title = view.title ? `${view.title} - Bakul 9 - Djisamsoe.id` : 'Bakul 9 - Djisamsoe.id';
    document.body.dataset.theme = view.theme || '';
    current.cleanup = view.mount?.(main, ctx) || null;
    current.path = url.pathname;
    current.search = url.search;

    if (restoreScroll != null) jumpTo(restoreScroll);
    else if (url.hash) {
      const target = document.getElementById(url.hash.slice(1));
      if (target) jumpTo(target.getBoundingClientRect().top + window.scrollY);
      else jumpTo(0);
    } else jumpTo(0);
  };

  const canTransition = transition && document.startViewTransition && !prefersReducedMotion();
  if (canTransition) {
    const vt = document.startViewTransition(swap);
    await vt.updateCallbackDone.catch(() => {});
    vt.finished.finally(() => document.querySelectorAll('[style*="view-transition-name"]').forEach((el) => { el.style.viewTransitionName = ''; }));
  } else swap();

  // Move focus to <main> on client-side navigations only, so the first Tab
  // on a fresh load still reaches the skip link.
  if (!firstRender && restoreScroll == null && !url.hash) main.focus({ preventScroll: true });
  firstRender = false;
  announce(view.title || 'Beranda');
  hooks.after.forEach((fn) => fn(ctx));
}

export const navigate = (href, { replace = false, up = false } = {}) => {
  const url = new URL(href, location.href);
  if (url.origin !== location.origin) { location.href = href; return; }
  const samePage = url.pathname === location.pathname && url.search === location.search;
  if (samePage && url.hash) {
    history.replaceState({ ...(history.state || {}), from: history.state?.from || null }, '', url);
    scrollToEl(document.getElementById(url.hash.slice(1)));
    return;
  }
  // A link to the page already open reloads it in place: no duplicate entry.
  if (samePage) replace = true;
  saveScroll();
  // up: a back link climbing to the page's parent. The parent must not
  // remember the child as where it came from, or the two would point back at
  // each other forever (child -> parent -> child -> ...).
  const from = up ? null : replace ? history.state?.from || null : location.pathname + location.search;
  history[replace ? 'replaceState' : 'pushState']({ from }, '', url);
  render();
};

/** Update the query string without re-rendering (filters, search). */
export const setQuery = (params) => {
  const url = new URL(location.href);
  Object.entries(params).forEach(([k, v]) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k)));
  history.replaceState(history.state, '', url);
};

export const startRouter = () => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.dataset.external != null) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    e.preventDefault();

    // A back link to the page this one was opened from steps back through
    // history, so that page comes back with its scroll position.
    // Otherwise it climbs to the parent page as a fresh start (no "from"),
    // so back links always lead toward the home page and never loop.
    if (a.hasAttribute('data-back')) {
      if (history.state?.from === url.pathname + url.search) history.back();
      else navigate(url.href, { up: true });
      return;
    }

    // Shared-element transition: card photo → profile hero.
    const slug = a.dataset.vt || a.dataset.vtLink;
    if (slug) {
      // Only one element may carry the name, or the transition is skipped.
      document.querySelectorAll('[style*="view-transition-name"]').forEach((el) => { el.style.viewTransitionName = ''; });
      const media = document.querySelector(`[data-vt="${CSS.escape(slug)}"]`);
      if (media) media.style.viewTransitionName = 'place-media';
    }
    navigate(url.href);
  });

  window.addEventListener('popstate', () => {
    // Hash-only change on the same page: scroll, don't re-render.
    if (location.pathname === current.path && location.search === current.search) {
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) jumpTo(target.getBoundingClientRect().top + window.scrollY);
      else if (history.state?.scrollY != null) jumpTo(history.state.scrollY);
      return;
    }
    render({ restoreScroll: history.state?.scrollY ?? 0, transition: false });
  });

  render({ transition: false });
};
