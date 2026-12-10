import { CHANNELS } from '../data/awave.js';
import { BASE } from './base.js';

/* Our podcast photos also come 480 and 800 wide (x-480.jpg, x-800.jpg):
   a thumbnail asks for the smallest that still covers it, so a 64px row
   doesn't fetch and decode a 1280px picture. */
const sized = (id, w) => (!id.startsWith('/podcast/') ? id : w <= 240 ? id.replace(/\.jpg$/, '-480.jpg') : w <= 720 ? id.replace(/\.jpg$/, '-800.jpg') : id);

/** A picture's url: our own file ("/podcast/x.jpg", served under the base) or an Unsplash id at a given size. */
export const photo = (id, w, h) => (id.startsWith('/') ? BASE + sized(id, w)
  : `https://images.unsplash.com/${id}?w=${w}${h ? `&h=${h}` : ''}&fit=crop&crop=faces,center&auto=format&q=72`);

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
