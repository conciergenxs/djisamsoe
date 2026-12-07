import { CHANNELS } from '../data/awave.js';

/** Unsplash image url at a given size. */
export const photo = (id, w, h) => `https://images.unsplash.com/${id}?w=${w}${h ? `&h=${h}` : ''}&fit=crop&crop=faces,center&auto=format&q=72`;

/** 2530 → "42:10"; with hours → "1:02:05". */
export const clock = (secs) => {
  const s = Math.max(0, Math.floor(secs));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
};

/** 2530 → "42 mnt". */
export const minutes = (secs) => `${Math.round(secs / 60)} mnt`;

export const channelName = (id) => CHANNELS.find((c) => c.id === id)?.name || '';

/** Short meta line for a playable item. */
export const itemMeta = (item) => (item.kind === 'episode' ? `Ep. ${String(item.no).padStart(2, '0')} · ${minutes(item.duration)}` : `${item.tracks.length} lagu · ${minutes(item.duration)}`);

export const typeLabel = (item) => (item.kind === 'episode' ? 'Podcast' : 'Playlist');

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
/** '2026-12-05' -> '05 Des 2026' */
export const day = (iso) => { const [y, m, d] = iso.split('-'); return `${d} ${BULAN[+m - 1]} ${y}`; };
