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

/** Announce a short message to screen readers via the global live region. */
export const announce = (msg) => {
  const el = document.getElementById('announcer');
  if (!el) return;
  el.textContent = '';
  requestAnimationFrame(() => { el.textContent = msg; });
};
