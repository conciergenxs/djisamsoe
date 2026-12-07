/**
 * Song clips from Deezer's public API.
 * - A clip's link carries a token that expires after about 15 minutes, so it
 *   is looked up when the song is about to play, never stored in the data.
 * - The API sends no CORS headers; it answers JSONP, so the lookup loads a
 *   script from api.deezer.com.
 */

const KEEP = 10 * 60 * 1000;
const cache = new Map();
let n = 0;

/** { preview, cover, link } for a Deezer track id, or null if it cannot play. */
export const songInfo = (id) => {
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < KEEP) return hit.info;
  const info = new Promise((resolve) => {
    const cb = `awaveDz${++n}`;
    const tag = document.createElement('script');
    const done = (v) => {
      clearTimeout(timer);
      delete window[cb];
      tag.remove();
      if (!v) cache.delete(id);
      resolve(v);
    };
    const timer = setTimeout(() => done(null), 8000);
    window[cb] = (d) => done(d && d.readable !== false && d.preview
      ? { preview: d.preview, cover: d.album?.cover_medium || null, link: d.link || null }
      : null);
    tag.onerror = () => done(null);
    tag.src = `https://api.deezer.com/track/${encodeURIComponent(id)}?output=jsonp&callback=${cb}`;
    document.head.appendChild(tag);
  });
  cache.set(id, { at: Date.now(), info });
  return info;
};

/** Drop a cached clip, e.g. after its link stopped working. */
export const forget = (id) => cache.delete(id);
