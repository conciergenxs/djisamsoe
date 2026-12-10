import { html } from '../lib/dom.js';
import { img } from '../lib/image.js';
import { priceRange, rupiah, longDate } from '../lib/format.js';
import { saved } from '../store/saved.js';
import { visited } from '../store/visited.js';
import { rating, icon } from './graphics.js';

/* ---- Rating: the place's stars out of 9, nothing else ------------------ */
export const levelMark = (r, { size = 'sm' } = {}) => html`<span class="level level--${size}">${rating(r.stars, 'level-stars')}</span>`;

/* ---- Save toggle ------------------------------------------------------- */
export const saveButton = (r, { variant = 'text' } = {}) => {
  const on = saved.has(r.slug);
  return html`<button
    type="button"
    class="save-btn ${variant === 'icon' ? 'save-btn--icon' : ''}"
    data-save="${r.slug}"
    data-name="${r.name}"
    aria-pressed="${on}"
    ${variant === 'icon' ? html`aria-label="Simpan ${r.name}"` : ''}
  >${icon('bookmark')}${variant === 'icon' ? '' : html`<span data-save-label>${on ? 'Tersimpan' : 'Simpan tempat'}</span>`}</button>`;
};

/* ---- Visited mark ------------------------------------------------------
   A gold "Dikunjungi" tag on a card's photo for places the reader has been
   to. Always in the markup so it can appear or go without a re-render. */
export const visitedMark = (r, className = '') =>
  html`<span class="been ${className}" data-been="${r.slug}" ${visited.has(r.slug) ? '' : 'hidden'}>${icon('check')}Dikunjungi</span>`;

/* ---- Restaurant card (listing) ----------------------------------------
   Image, then text set directly on the page: no box, no border. */
export const restaurantCard = (r, { sizes = '(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 92vw', extra = '', index = 0 } = {}) => html`
  <article class="r-card" data-reveal="rise" data-delay="${(index % 3) * 90}">
    <div class="r-card-media">
      <a href="/tempat/${r.slug}" class="media media--4x5 graded" data-vt="${r.slug}" tabindex="-1" aria-hidden="true">
        ${img(r.hero, { alt: '', sizes, ratio: 4 / 5, max: 1440 })}
      </a>
      ${visitedMark(r, 'r-card-been')}
      <div class="r-card-save">${saveButton(r, { variant: 'icon' })}</div>
    </div>
    <div class="r-card-body">
      <div class="r-card-top">
        ${levelMark(r)}
        <span class="t-meta">${r.area}, ${r.city}</span>
      </div>
      <h3 class="r-card-title t-h4"><a href="/tempat/${r.slug}" data-vt-link="${r.slug}">${r.name}</a></h3>
      <p class="r-card-note t-small t-muted">${r.note}</p>
      <dl class="r-card-facts">
        <div><dt>Hidangan andalan</dt><dd>${r.signature}</dd></div>
        <div><dt>Per orang</dt><dd>${priceRange(r.price)}</dd></div>
        ${extra}
      </dl>
    </div>
  </article>`;

/* Price tier, shown the way food apps do: four marks, the reached ones lit.
   Tiers follow the top of the per-person range. */
const PRICE_TIERS = [30000, 45000, 80000];
export const priceTier = ([, max]) => PRICE_TIERS.filter((t) => max > t).length + 1;
export const priceMark = (price) => {
  const tier = priceTier(price);
  return html`<span class="price-mark" role="img" aria-label="Kisaran harga ${priceRange(price)} per orang">${[1, 2, 3, 4].map((i) => html`<span class="${i <= tier ? 'on' : ''}" aria-hidden="true">$</span>`)}</span>`;
};

/* ---- Place card (the home page's photo card, with price) --------------- */
export const placeCard = (r, { index = 0, sizes = '(min-width: 1100px) 23vw, (min-width: 700px) 46vw, 92vw' } = {}) => {
  return html`<article class="pc" data-reveal="rise" data-delay="${(index % 4) * 80}">
    <a href="/tempat/${r.slug}" class="pc-link" data-vt-link="${r.slug}">
      <span class="pc-media media" data-vt="${r.slug}">${img(r.hero, { alt: '', sizes, ratio: 3 / 4, max: 1080, position: r.heroPosition })}</span>
      <span class="pc-shade" aria-hidden="true"></span>
      ${visitedMark(r, 'pc-been')}
      <span class="pc-body">
        ${rating(r.stars, 'pc-stars')}
        <span class="pc-name">${r.name}</span>
        <span class="pc-meta">
          <span class="pc-place">${icon('pin')}${r.area}, ${r.city}</span>
          ${priceMark(r.price)}
        </span>
      </span>
    </a>
    <span class="pc-save">${saveButton(r, { variant: 'icon' })}</span>
  </article>`;
};

/** Occasion-specific facts for collection pages. */
export const occasionFacts = (r, occasion) => {
  const o = r.occasions[occasion];
  if (!o) return '';
  if (occasion === 'keluarga') return html`<div><dt>Meja</dt><dd>${o.table}</dd></div><div><dt>Reservasi</dt><dd>${o.reservation}</dd></div>`;
  if (occasion === 'berdua') return html`<div><dt>Suasana</dt><dd>${o.mood}</dd></div><div><dt>Untuk berdua</dt><dd>Sekitar ${rupiah(o.costForTwo)}</dd></div>`;
  if (occasion === 'sendiri') return html`<div><dt>Porsi</dt><dd>${o.portion}</dd></div><div><dt>Khas kota</dt><dd>${o.local}</dd></div>`;
  return '';
};

/* Title with its gold phrase (titleEm), as on the home page's blades. */
export const gildTitle = (s) => {
  const k = s.titleEm ? s.title.indexOf(s.titleEm) : -1;
  if (k < 0) return s.title;
  return html`${s.title.slice(0, k)}<em class="accent">${s.titleEm}</em>${s.title.slice(k + s.titleEm.length)}`;
};

/* ---- Story tile: the place card's twin, for the Cerita listing ---------
   Same photo card as Panduan; the pilar and format sit top-left as on the
   home page's blades, the date and reading time take the price's place. */
export const storyTile = (s, pillars, { index = 0, sizes = '(min-width: 1100px) 23vw, (min-width: 700px) 46vw, 92vw' } = {}) => {
  const pillar = pillars.find((p) => p.id === s.pillar);
  const video = s.format === 'video';
  return html`<article class="pc st" data-reveal="rise" data-delay="${(index % 4) * 80}">
    <a href="/cerita/${s.slug}" class="pc-link">
      <span class="pc-media media">${img(s.cover, { alt: '', sizes, ratio: 3 / 4, max: 1080 })}</span>
      <span class="pc-shade" aria-hidden="true"></span>
      <span class="st-tags">
        ${pillar ? html`<span class="blade-tag">${pillar.name}</span>` : ''}
        ${video ? html`<span class="blade-tag">${icon('play')}Video</span>` : ''}
      </span>
      <span class="pc-body">
        <span class="pc-name">${gildTitle(s)}</span>
        <span class="pc-meta">
          <span>${longDate(s.date)}</span>
          <span>${video ? s.duration : `${s.minutes} menit baca`}</span>
        </span>
      </span>
    </a>
  </article>`;
};

/* ---- Empty & loading states ------------------------------------------- */
export const skeletonPlaces = (n = 4) =>
  html`${Array.from({ length: n }, () => html`<div class="pc is-skeleton" aria-hidden="true"></div>`)}`;

export const skeletonCards = (n = 6) =>
  html`${Array.from({ length: n }, () => html`<div class="r-card is-skeleton" aria-hidden="true"><div class="media media--4x5"></div><div class="sk-line"></div><div class="sk-line sk-line--short"></div></div>`)}`;
