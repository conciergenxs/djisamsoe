import { html, raw } from '../lib/dom.js';

/* ==========================================================================
   Bakul 9 graphic language
   - Emblem: a {9/4} star (one continuous line through 9 points, like a strand
     woven through a bakul rim) inside a ring of 36 rays from the moodboard's
     gold starburst.
   - Star: 9-point mark used for the three recognition levels.
   - Ubin: the moodboard's geometric tile grid, generated deterministically.
   ========================================================================== */

const pt = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(r * Math.cos(a)).toFixed(3), +(r * Math.sin(a)).toFixed(3)];
};

const starPolygon = (r, n = 9, step = 4) => {
  const pts = [];
  for (let i = 0, k = 0; i < n; i += 1, k = (k + step) % n) pts.push(pt(r, (k * 360) / n));
  return 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';
};

const rays = (() => {
  let d = '';
  for (let i = 0; i < 36; i += 1) {
    const deg = i * 10;
    const onPoint = i % 4 === 0; // aligns with the 9 star points (every 40°)
    const [x1, y1] = pt(onPoint ? 37 : 39.5, deg);
    const [x2, y2] = pt(onPoint ? 45.5 : 43.5, deg);
    d += `M${x1} ${y1}L${x2} ${y2}`;
  }
  return d;
})();

const STAR = starPolygon(31);

/**
 * @param {object} o
 * @param {string} [o.className]
 * @param {string} [o.label]  accessible name; omit for decorative use
 * @param {boolean} [o.flat]  single-colour (currentColor) instead of gradient
 */
export const emblem = ({ className = '', label, flat = false } = {}) => {
  const stroke = flat ? 'currentColor' : 'url(#g-gold)';
  return html`<svg class="emblem ${className}" viewBox="-50 -50 100 100" ${label ? html`role="img" aria-label="${label}"` : html`aria-hidden="true" focusable="false"`}>
    <circle class="emblem-ring" r="48" fill="none" stroke="${stroke}" stroke-width="0.9" />
    <path class="emblem-rays" d="${rays}" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round" />
    <path class="emblem-star" d="${STAR}" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round" />
    <circle class="emblem-core" r="5.5" fill="none" stroke="${stroke}" stroke-width="1.1" />
    <circle r="1.8" fill="${stroke}" />
  </svg>`;
};

/** Rating star, from the Figma board (node 1768:2749; source in src/assets/rating-star.svg).
    Fill comes from CSS: the shared #g-star gradient, or a flat colour on paper. */
const RATING_STAR = 'M19.2935 0L23.7627 7.31176L31.8862 4.58337L30.6099 13.0572L38.5866 16.1889L32.162 21.8598L36.2596 29.3861L27.6928 29.6007L25.9939 38L19.2935 32.6578L12.593 38L10.8941 29.6007L2.32739 29.3861L6.42496 21.8598L0.000352585 16.1889L7.97709 13.0572L6.70078 4.58337L14.8243 7.31176L19.2935 0Z';

/** Parent-brand logo: the DJI SAM SOE wordmark from djisamsoe.id. Decorative unless a label is given. */
export const dssLogo = (className = '', label = '') =>
  html`<img class="dss-logo ${className}" src="/images/dss/logo-dji-sam-soe.png" width="166" height="40" alt="${label}" decoding="async" />`;

/** Rating star, in the text gold (used by the rating marks). */
export const logoMark = (className = '') =>
  html`<svg class="logo-mark ${className}" viewBox="0 0 39 38" aria-hidden="true" focusable="false"><path d="${RATING_STAR}" fill="url(#g-gold-text)" /></svg>`;

export const star = (className = '') =>
  html`<svg class="star ${className}" viewBox="0 0 39 38" aria-hidden="true" focusable="false"><path d="${RATING_STAR}" /></svg>`;

/** A place's rating out of 9: the stars it earned in gold, the rest as gold
    outlines, so the gap to 9 reads at a glance. Pass the wrapper's class. */
export const MAX_STARS = 9;
export const rating = (n, className = '') =>
  html`<span class="${className} rate" role="img" aria-label="${n} dari ${MAX_STARS} bintang">${Array.from({ length: MAX_STARS }, (_, i) => star(i < n ? '' : 'is-off'))}</span>`;

/* ---- Icons: 1.25px strokes on a 24 grid, drawn for this site ----------- */
const ICONS = {
  search: '<circle cx="10.5" cy="10.5" r="6.25"/><path d="m15.2 15.2 5.3 5.3"/>',
  bookmark: '<path d="M6.5 3.75h11v16.5L12 16.4l-5.5 3.85z"/>',
  arrow: '<path d="M4 12h15.5M14 6.5l5.5 5.5-5.5 5.5"/>',
  arrowLeft: '<path d="M20 12H4.5M10 6.5 4.5 12l5.5 5.5"/>',
  chevronLeft: '<path d="m14.5 6-6 6 6 6"/>',
  chevronDown: '<path d="m6 9.5 6 6 6-6"/>',
  close: '<path d="m5.5 5.5 13 13M18.5 5.5l-13 13"/>',
  plus: '<path d="M12 4.5v15M4.5 12h15"/>',
  minus: '<path d="M4.5 12h15"/>',
  play: '<path d="M8.5 5.75v12.5L18.5 12z"/>',
  ticket: '<path d="M3.75 7.25h16.5v3a1.75 1.75 0 0 0 0 3.5v3H3.75v-3a1.75 1.75 0 0 0 0-3.5z"/><path d="M14.5 7.5v9" stroke-dasharray="1.6 1.6"/>',
  pin: '<path d="M12 20.5s6.25-5.6 6.25-10.25a6.25 6.25 0 1 0-12.5 0C5.75 14.9 12 20.5 12 20.5z"/><circle cx="12" cy="10.25" r="2.1"/>',
  clock: '<circle cx="12" cy="12" r="8.25"/><path d="M12 7.5V12l3 2"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
  pause: '<path d="M9 6.5v11M15 6.5v11"/>',
  share: '<path d="M12 3.75v11"/><path d="m7.75 8 4.25-4.25L16.25 8"/><path d="M5.75 12.5v7.25h12.5V12.5"/>',
  pencil: '<path d="M4.75 19.25h3.75l10-10-3.75-3.75-10 10z"/><path d="m13 7 3.75 3.75"/>',
  check: '<path d="m5.5 12.5 4 4 9-9.5"/>',
  visited: '<circle cx="12" cy="12" r="8.25"/><path d="m8.4 12.3 2.5 2.5 4.9-5.1"/>',
  lock: '<rect x="5.75" y="10.5" width="12.5" height="9.25" rx="1.5"/><path d="M8.75 10.5V8a3.25 3.25 0 0 1 6.5 0v2.5"/>',
};

export const icon = (name, className = '') =>
  html`<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${raw(ICONS[name] || '')}</svg>`;

/* ---- Ubin: deterministic geometric tile panel --------------------------- */
const rng = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

export const ubin = ({ cols = 12, rows = 4, seed = 9, className = '' } = {}) => {
  const rand = rng(seed);
  const S = 40;
  const W = cols * S;
  const H = rows * S;
  let shapes = '';
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const ox = x * S;
      const oy = y * S;
      const r = rand();
      const rot = Math.floor(rand() * 4) * 90;
      const c = `${ox + S / 2} ${oy + S / 2}`;
      if (r < 0.14) shapes += `<path class="f" d="M${ox} ${oy}h${S}A${S} ${S} 0 0 1 ${ox} ${oy + S}z" transform="rotate(${rot} ${c})"/>`;
      else if (r < 0.24) shapes += `<circle class="s" cx="${ox + S / 2}" cy="${oy + S / 2}" r="${S / 2 - 0.5}"/>`;
      else if (r < 0.31) shapes += `<path class="f" d="M${ox} ${oy}h${S}L${ox} ${oy + S}z" transform="rotate(${rot} ${c})"/>`;
      else if (r < 0.37) shapes += `<rect class="f" x="${ox}" y="${oy}" width="${S}" height="${S}"/>`;
      else if (r < 0.45) {
        const pts = [];
        for (let i = 0; i < 8; i += 1) {
          const [px, py] = pt(i % 2 ? 3.2 : 13, i * 45);
          pts.push(`${ox + S / 2 + px} ${oy + S / 2 + py}`);
        }
        shapes += `<path class="f" d="M${pts.join('L')}z"/>`;
      } else if (r < 0.5) shapes += `<circle class="s" cx="${ox + S / 2}" cy="${oy + S / 2}" r="${S / 4}"/>`;
    }
  }
  let grid = '';
  for (let x = 0; x <= cols; x += 1) grid += `M${x * S} 0V${H}`;
  for (let y = 0; y <= rows; y += 1) grid += `M0 ${y * S}H${W}`;
  return html`<svg class="ubin ${className}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <path class="g" d="${grid}"/>${raw(shapes)}
  </svg>`;
};
