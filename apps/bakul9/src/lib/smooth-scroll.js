import Lenis from 'lenis';
import { prefersReducedMotion } from './dom.js';

/* Smooth, inertial wheel scrolling (Lenis). The page still scrolls natively,
   so position, anchors, keyboard and assistive tech behave as usual; only the
   wheel input is eased. Off under prefers-reduced-motion, and paused while a
   dialog or the menu owns the page. */
let lenis = null;

export const initSmoothScroll = () => {
  if (lenis || prefersReducedMotion()) return;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
  const tick = (t) => { lenis.raf(t); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  const html = document.documentElement;
  new MutationObserver(() => (html.classList.contains('has-dialog') ? lenis.stop() : lenis.start()))
    .observe(html, { attributes: true, attributeFilter: ['class'] });
};

/** Jump without easing (route changes, restoring a position). */
export const jumpTo = (y) => {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
};

/** Scroll to an element (in-page anchors). */
export const scrollToEl = (el) => {
  if (!el) return;
  // Measured from the page's real position (Lenis's own can lag after a
  // native jump), less the fixed header (the root's scroll-padding-top).
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad);
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

