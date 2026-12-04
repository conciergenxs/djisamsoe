import { html } from './dom.js';
import MEDIA from '../data/media.json';

/**
 * Responsive image from the media library.
 * Two kinds of entries:
 *  - Unsplash photos (`src`): the CDN resizes and picks AVIF/WebP per request,
 *    so one key yields a full srcset.
 *  - Local art-directed photos (`local`, `widths`, `ext`): pre-sized files in
 *    /public, e.g. /images/cover/banner-1-1280.webp (sources in src/assets).
 */
const WIDTHS = [480, 720, 1080, 1440, 1920, 2400];

const url = (src, w, ratio) => {
  const p = new URLSearchParams({ w: String(w), q: w > 1400 ? '68' : '72', auto: 'format', fit: 'crop', crop: 'faces,center' });
  if (ratio) p.set('h', String(Math.round(w / ratio)));
  return `${src}?${p}`;
};

export const mediaSrc = (key, w = 1080, ratio) => {
  const m = MEDIA[key];
  return m ? url(m.src, w, ratio) : '';
};

export const mediaCredit = (key) => MEDIA[key]?.page;
/** Keys of photos that need a credit line (local commissioned photos do not). */
export const mediaKeys = () => Object.keys(MEDIA).filter((k) => MEDIA[k].page);

const localFile = (m, w) => `${m.local}-${w}.${m.ext}`;

/**
 * @param {string} key   media library key
 * @param {object} o
 * @param {string} o.alt       descriptive alt text (Indonesian); '' for decorative
 * @param {string} o.sizes     sizes attribute
 * @param {number} [o.ratio]   crop ratio (w/h) for the CDN; omit to keep original
 * @param {boolean} [o.eager]  above-the-fold images
 * @param {string} [o.position] object-position
 */
export const img = (key, { alt = '', sizes = '100vw', ratio, eager = false, position, max = 2400 } = {}) => {
  const m = MEDIA[key];
  if (!m) return html`<span class="media-missing" aria-hidden="true"></span>`;
  if (m.local) {
    const largest = m.widths[m.widths.length - 1];
    return html`<img
      src="${localFile(m, m.widths.find((w) => w >= 1080) || largest)}"
      srcset="${m.widths.map((w) => `${localFile(m, w)} ${w}w`).join(', ')}"
      sizes="${sizes}"
      alt="${alt}"
      ${eager ? html`fetchpriority="high"` : html`loading="lazy"`}
      decoding="async"
      ${position ? html`style="object-position:${position}"` : ''}
    />`;
  }
  const widths = WIDTHS.filter((w) => w <= max);
  const srcset = widths.map((w) => `${url(m.src, w, ratio)} ${w}w`).join(', ');
  return html`<img
    src="${url(m.src, 1080, ratio)}"
    srcset="${srcset}"
    sizes="${sizes}"
    alt="${alt}"
    ${eager ? html`fetchpriority="high"` : html`loading="lazy"`}
    decoding="async"
    ${position ? html`style="object-position:${position}"` : ''}
  />`;
};

/** Fade images in after decode; called after every render. */
export const settleImages = (root) => {
  root.querySelectorAll('.media img:not(.is-loaded)').forEach((el) => {
    const done = () => el.classList.add('is-loaded');
    if (el.complete && el.naturalWidth) done();
    else {
      el.addEventListener('load', done, { once: true });
      el.addEventListener('error', done, { once: true });
    }
  });
};
