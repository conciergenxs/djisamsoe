/*
 * Where the app is served from. At a domain's root (dev, its own domain) the
 * base is '' and nothing here changes anything. On a shared host, e.g.
 * GitHub Pages at /djisamsoe/awave/, every root-relative link and file path
 * in the markup gets the prefix (see html() in dom.js), and the router
 * matches routes without it. Set at build time: BASE=/djisamsoe/awave/.
 */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

const esc = BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// "/x" but not "//host" and not a path that already has the base.
const bare = (p) => p.startsWith('/') && !p.startsWith('//') && !(p === BASE || p.startsWith(`${BASE}/`));
const ATTR = new RegExp(`(\\s(?:href|src|poster|data-src|data-video)=")(?=/)(?!//|${esc}(?:/|"))`, 'g');
const SRCSET = /(\ssrcset=")([^"]*)"/g;

/** Prefix the root-relative paths in a piece of markup. */
export const rebase = (s) => {
  if (!BASE) return s;
  return s
    .replace(ATTR, `$1${BASE}`)
    .replace(SRCSET, (_, a, v) => `${a}${v.split(',').map((part) => part.replace(/^(\s*)(\S+)/, (m, sp, u) => (bare(u) ? sp + BASE + u : m))).join(',')}"`);
};

/** The app's own path: the address without the base. */
export const strip = (pathname) => (BASE && (pathname === BASE || pathname.startsWith(`${BASE}/`)) ? pathname.slice(BASE.length) || '/' : pathname);

/**
 * A deep link opened on a static host lands on its 404 page, which sends it
 * here as ?__p=/the/path; put the real address back before the router starts.
 */
export const restoreDeepLink = () => {
  const p = new URLSearchParams(location.search).get('__p');
  if (p != null && p.startsWith('/')) history.replaceState(null, '', BASE + p);
};
