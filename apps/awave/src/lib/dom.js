import { rebase } from './base.js';

/**
 * Minimal, safe string templating.
 * Interpolated values are HTML-escaped unless they come from another `html`
 * call (SafeHTML) or are explicitly wrapped with `raw()`.
 */
class SafeHTML {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

const serialize = (v) => {
  if (v == null || v === false) return '';
  if (v instanceof SafeHTML) return v.value;
  if (Array.isArray(v)) return v.map(serialize).join('');
  return escape(v);
};

export const html = (strings, ...values) =>
  new SafeHTML(rebase(strings.reduce((out, s, i) => out + s + (i < values.length ? serialize(values[i]) : ''), '')));

export const raw = (s) => new SafeHTML(String(s));

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Phones, tablets and touch screens get the light version of the motion:
 * there an SVG wave filter (and a wide blur) is redrawn on the CPU every
 * frame, which drops frames when it covers the screen or runs while the page
 * scrolls. The light version moves by opacity and transform only.
 */
/** Touch screens where the home page's hand-offs run as scroll-driven CSS
 *  animations (home.css), so the script leaves them alone. */
export const scrollDriven = () => !!window.CSS?.supports?.('animation-timeline: scroll()')
  && window.matchMedia('(pointer: coarse) and (prefers-reduced-motion: no-preference)').matches;
/* Phones in portrait get each hero photo cut to its phone focal point at
   full height (half the pixels to fetch and decode); the crop keeps
   --pos-m's percentages landing on the same spot. */
export const PHONE = '(max-width: 480px)';

export const lite = () => window.matchMedia('(max-width: 860px), (pointer: coarse)').matches;

/** Announce a short message to screen readers via the global live region. */
export const announce = (msg) => {
  const el = document.getElementById('announcer');
  if (!el) return;
  el.textContent = '';
  requestAnimationFrame(() => { el.textContent = msg; });
};
