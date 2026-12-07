import { prefersReducedMotion, lite } from './dom.js';

/** Reveal [data-reveal] elements as they scroll into view. */
export const initReveal = (root) => {
  const els = [...root.querySelectorAll('[data-reveal]')];
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return () => {}; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  els.forEach((e) => io.observe(e));
  const stopWave = waveIn(root);
  return () => { io.disconnect(); stopWave(); };
};

/*
 * Headlines come in like a station being tuned: the first time one is seen,
 * a wave of horizontal bands runs through it and settles into clean type.
 * Once per headline; never again on that page.
 */
const HEADLINES = '.h2, .bn-t, .lib-t, .ch-h';
const NS = 'http://www.w3.org/2000/svg';
let uid = 0;

export const waveIn = (root) => {
  // Touch devices: the headlines come in while the page scrolls, where a
  // filter per headline costs frames; their words still rise in.
  if (prefersReducedMotion() || lite() || !('IntersectionObserver' in window)) return () => {};
  const els = [...root.querySelectorAll(HEADLINES)].filter((e) => !e.closest('.visually-hidden'));
  if (!els.length) return () => {};
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  document.body.append(svg);
  const rafs = new Map();

  const run = (el) => {
    const id = `hw-${++uid}`;
    svg.insertAdjacentHTML('beforeend', `<filter id="${id}" x="-4%" y="-35%" width="108%" height="170%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.002 0.03" numOctaves="1" seed="${uid % 50}"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>`);
    const f = svg.lastElementChild;
    const turb = f.firstElementChild;
    const disp = f.lastElementChild;
    // The swing follows the type size, so a big title and a small one move alike.
    const amp = parseFloat(getComputedStyle(el).fontSize) * 0.32;
    el.style.filter = `url(#${id})`;
    // Words that rise in on a delay: start the wave as the first one rises.
    const ds = [...el.querySelectorAll('.w > i')].map((i) => parseFloat(i.style.getPropertyValue('--d')) || 0);
    const wait = ds.length ? Math.min(...ds) : 0;
    let t0;
    const step = (now) => {
      t0 ??= now + wait;
      const p = Math.max(0, Math.min(1, (now - t0) / 1600));
      const a = (1 - p) ** 2.2;
      disp.setAttribute('scale', (a * amp).toFixed(1));
      turb.setAttribute('baseFrequency', `0.002 ${(0.034 - p * 0.016).toFixed(4)}`);
      if (p < 1) rafs.set(el, requestAnimationFrame(step));
      else { el.style.filter = ''; f.remove(); rafs.delete(el); }
    };
    rafs.set(el, requestAnimationFrame(step));
  };

  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    run(en.target);
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  els.forEach((e) => io.observe(e));
  return () => {
    io.disconnect();
    rafs.forEach((r, el) => { cancelAnimationFrame(r); el.style.filter = ''; });
    svg.remove();
  };
};
