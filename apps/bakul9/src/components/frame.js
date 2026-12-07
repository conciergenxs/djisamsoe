import { html, raw } from '../lib/dom.js';

/* Gold frame, in the manner of a 1930s Indies Art Deco
   menu: three separate pieces (left corner, crest, right corner). Thick-thin
   rules in metallic gold. Each corner steps in three concave cuts, like the
   tiers of a deco cornice, with a quarter sunrise nested between them; the
   crest is a half sunrise of thirteen rays with a small pendant.
   Opens the home page's section 2 and, flipped (.frame--foot), closes the
   foot of every page, so the site reads as one framed sheet. Pass a unique
   id per instance (it names the gradients) and a class for placement. */
const polar = (cx, cy) => (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
};
const rays = (at, r1, r2, degs) => degs.map((d) => `M${at(r1, d)}L${at(r2, d)}`).join('');
const CORNER = (() => {
  const at = polar(0.5, 0.5);
  const deg = (r, off) => (Math.asin(off / r) * 180) / Math.PI;
  const s0 = deg(36, 11); // where the sunrise rim meets the third tier
  return [
    '<path d="M80 .75H12.75A12 12 0 0 1 .75 12.75V80" stroke-width="1.5"/>',            // tier 1, heavy
    '<path d="M80 6.5H17.47A18 18 0 0 1 6.5 17.47V80" stroke-width="0.7"/>',            // tier 2, hairline
    '<path d="M50 11.5H22A24.15 24.15 0 0 1 11.5 22V50" stroke-width="0.7"/>',          // tier 3, short
    `<path d="M${at(36, s0)}A36 36 0 0 1 ${at(36, 90 - s0)}" stroke-width="0.9"/>`,      // sunrise rim
    `<path d="${rays(at, 27.5, 33.5, [30, 45, 60])}${rays(at, 29.5, 33.5, [37.5, 52.5])}" stroke-width="0.7"/>`,
    '<circle cx="50" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="11.5" cy="50" r="1.1" fill="currentColor" stroke="none"/>',
    '<path d="M3.6 1.6 5.6 3.6 3.6 5.6 1.6 3.6Z" fill="currentColor" stroke="none"/>',
  ].join('');
})();
const CREST = (() => {
  const at = polar(40, 0.75);
  const degs = Array.from({ length: 13 }, (_, i) => 15 + i * 12.5);
  return [
    `<path d="M${at(22, 0)}A22 22 0 0 1 ${at(22, 180)}" stroke-width="1.5"/>`,
    `<path d="M${at(25.5, 0)}A25.5 25.5 0 0 1 ${at(25.5, 180)}" stroke-width="0.6"/>`,
    `<path d="M${at(4.5, 0)}A4.5 4.5 0 0 1 ${at(4.5, 180)}Z" fill="currentColor" stroke="none"/>`,
    `<path d="${rays(at, 8, 18, degs.filter((_, i) => i % 2 === 0))}${rays(at, 8, 14.5, degs.filter((_, i) => i % 2))}" stroke-width="0.7"/>`,
    '<path d="M40 26.25V29.5" stroke-width="0.6"/>',
    '<path d="M40 29.5 42.2 31.7 40 33.9 37.8 31.7Z" fill="currentColor" stroke="none"/>',
  ].join('');
})();
// Metallic gold: one gradient per drawing, light at the top-left, deeper below.
const goldStroke = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfd59a"/><stop offset=".5" stop-color="#dfb95e"/><stop offset="1" stop-color="#7d5f33"/></linearGradient></defs>`;
/* The corner and the crest on their own, for other Art Deco pieces. */
export const decoCorner = (id, className = '') => html`<svg class="${className}" width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="url(#${id})" style="color:#dfb95e" aria-hidden="true">${raw(goldStroke(id) + CORNER)}</svg>`;
export const decoCrest = (id, className = '') => html`<svg class="${className}" width="80" height="36" viewBox="0 0 80 36" fill="none" stroke="url(#${id})" style="color:#dfb95e" aria-hidden="true">${raw(goldStroke(id) + CREST)}</svg>`;

export const frame = ({ id = 'fr', className = '' } = {}) => {
  const corner = (side) => html`<div class="fr-corner fr-corner--${side}">
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="url(#${id}-${side})" style="color:#dfb95e">${raw(goldStroke(`${id}-${side}`) + CORNER)}</svg>
    <span class="fr-arm fr-arm--h"></span>
    <span class="fr-arm fr-arm--v"></span>
  </div>`;
  return html`<div class="frame ${className}" aria-hidden="true">
    ${corner('l')}
    <div class="fr-crest">
      <span class="fr-arm fr-arm--in"></span>
      <svg width="80" height="36" viewBox="0 0 80 36" fill="none" stroke="url(#${id}-c)" style="color:#dfb95e">${raw(goldStroke(`${id}-c`) + CREST)}</svg>
      <span class="fr-arm fr-arm--out"></span>
    </div>
    ${corner('r')}
  </div>`;
};
