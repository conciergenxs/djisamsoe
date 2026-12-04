/**
 * "Tersimpan" (Wishlist) store.
 * Persists restaurant slugs to localStorage and notifies subscribers.
 * Swap `read`/`write` for an authenticated API when accounts exist.
 */
const KEY = 'bakul9:tersimpan';
const listeners = new Set();

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

const write = (list) => {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage unavailable: keep in memory */ }
};

let state = read();

const emit = () => listeners.forEach((fn) => fn(state));

export const saved = {
  all: () => [...state],
  has: (slug) => state.includes(slug),
  count: () => state.length,
  toggle(slug) {
    state = state.includes(slug) ? state.filter((s) => s !== slug) : [slug, ...state];
    write(state);
    emit();
    return state.includes(slug);
  },
  remove(slug) {
    state = state.filter((s) => s !== slug);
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
