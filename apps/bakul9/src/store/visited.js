/**
 * "Dikunjungi" store: the places the reader has been to, as in the
 * Michelin Guide's "visited" mark. One date per place (YYYY-MM-DD, the
 * reader's own calendar day), kept in localStorage; subscribers hear every
 * change. Swap `read`/`write` for an authenticated API when accounts exist.
 */
const KEY = 'bakul9:dikunjungi';
const listeners = new Set();

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Today in the reader's time zone, as YYYY-MM-DD. */
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    return Object.fromEntries(Object.entries(v).filter(([, d]) => ISO.test(d)));
  } catch {
    return {};
  }
};

const write = (map) => {
  try { localStorage.setItem(KEY, JSON.stringify(map)); } catch { /* storage unavailable: keep in memory */ }
};

let state = read();

const emit = () => listeners.forEach((fn) => fn(state));

export const visited = {
  has: (slug) => Boolean(state[slug]),
  /** The visit date (YYYY-MM-DD) or null. */
  date: (slug) => state[slug] || null,
  count: () => Object.keys(state).length,
  /** Slugs, latest visit first. */
  all: () => Object.keys(state).sort((a, b) => (state[b] < state[a] ? -1 : state[b] > state[a] ? 1 : 0)),
  /** Mark a place visited on a date (today by default); a future date becomes today. */
  set(slug, date = today()) {
    const t = today();
    state = { ...state, [slug]: ISO.test(date) && date <= t ? date : t };
    write(state);
    emit();
  },
  remove(slug) {
    if (!state[slug]) return;
    const { [slug]: _, ...rest } = state;
    state = rest;
    write(state);
    emit();
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

// Keep tabs in sync.
window.addEventListener('storage', (e) => {
  if (e.key === KEY) { state = read(); emit(); }
});
