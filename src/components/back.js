import { html } from '../lib/dom.js';
import { icon } from './graphics.js';

/* Back link at the top of a page. It returns to the in-app page this one
   was opened from (ctx.from, kept by the router) and says where that is;
   opened directly, it falls back to the page's natural parent. */
const NAMES = [
  [/^\/$/, 'Kembali ke Bakul 9'],
  [/^\/panduan$/, 'Kembali ke Panduan'],
  [/^\/koleksi\//, 'Kembali ke Koleksi'],
  [/^\/cerita$/, 'Kembali ke Cerita'],
  [/^\/cerita\//, 'Kembali ke cerita sebelumnya'],
  [/^\/tempat\//, 'Kembali ke tempat sebelumnya'],
  [/^\/tentang$/, 'Kembali ke Tentang'],
  [/^\/bantuan$/, 'Kembali ke Bantuan'],
  [/^\/ketentuan$/, 'Kembali ke Ketentuan'],
];
const nameFor = (href) => {
  const path = href.split(/[?#]/)[0];
  return NAMES.find(([re]) => re.test(path))?.[1] || 'Kembali';
};

export const backLink = (ctx, fallback = '/') => {
  const href = ctx.from && ctx.from !== ctx.path + (ctx.query.toString() ? `?${ctx.query}` : '') ? ctx.from : fallback;
  return html`<a href="${href}" class="ab-back" data-back>${icon('chevronLeft')}<span>${nameFor(href)}</span></a>`;
};
