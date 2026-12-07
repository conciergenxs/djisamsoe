import { prefersReducedMotion } from './dom.js';

/**
 * Motion is used for three jobs only:
 *  1. reveal  — content arrives as it enters the viewport (once)
 *  2. depth   — subtle parallax on large photography
 *  3. stack   — full-height panels that settle under the next one
 * Everything is disabled under prefers-reduced-motion.
 */

let revealObserver;
let scrollHandlers = new Set();
let ticking = false;

/* ---- Split headings into masked words, staggered by visual line ------- */
const splitWords = (el) => {
  if (el.dataset.split === 'done') return;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(document.createTextNode(' ')); return; }
          const w = document.createElement('span');
          w.className = 'w';
          const wi = document.createElement('span');
          wi.className = 'wi';
          wi.textContent = part;
          w.append(wi);
          frag.append(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.matches('svg, .no-split')) {
        walk(child);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        // Inline marks (e.g. the emblem inside a headline) rise as one word.
        const w = document.createElement('span');
        w.className = 'w';
        const wi = document.createElement('span');
        wi.className = 'wi';
        child.replaceWith(w);
        wi.append(child);
        w.append(wi);
      }
    });
  };
  walk(el);
  el.dataset.split = 'done';
  // Stagger by line: words that share an offsetTop belong to the same line.
  const words = [...el.querySelectorAll('.w')];
  let line = -1;
  let lastTop = null;
  words.forEach((w) => {
    const top = w.offsetTop;
    if (lastTop === null || Math.abs(top - lastTop) > 4) { line += 1; lastTop = top; }
    w.firstChild.style.setProperty('--d', `${line * 90 + (parseInt(el.dataset.delay || 0, 10))}ms`);
  });
};

const reveal = (el) => {
  el.classList.add('is-in');
  revealObserver?.unobserve(el);
};

export const initReveals = (root = document) => {
  const els = [...root.querySelectorAll('[data-reveal]:not(.is-in)')];
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  revealObserver ??= new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && reveal(e.target)),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
  );
  els.forEach((el) => {
    if (el.dataset.reveal === 'lines') splitWords(el);
    if (el.dataset.delay && el.dataset.reveal !== 'lines') el.style.setProperty('--delay', `${el.dataset.delay}ms`);
    revealObserver.observe(el);
  });
};

/* ---- Scroll loop (single rAF, shared by parallax + stack) -------------- */
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    scrollHandlers.forEach((fn) => fn());
    ticking = false;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

export const resetScrollEffects = () => { scrollHandlers = new Set(); };

/** Parallax: [data-parallax="0.1"] moves its first child against scroll. */
export const initParallax = (root = document) => {
  if (prefersReducedMotion()) return;
  const items = [...root.querySelectorAll('[data-parallax]')].map((el) => ({
    el,
    target: el.firstElementChild,
    speed: parseFloat(el.dataset.parallax) || 0.1,
  }));
  if (!items.length) return;
  const vh = () => window.innerHeight;
  const update = () => {
    items.forEach(({ el, target, speed }) => {
      if (!target) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh() + 100) return;
      const progress = (r.top + r.height / 2 - vh() / 2) / vh(); // -1..1 around centre
      target.style.transform = `translate3d(0, ${(progress * speed * 100).toFixed(2)}%, 0) scale(${1 + speed * 1.2})`;
    });
  };
  scrollHandlers.add(update);
  update();
};

/**
 * Stacked panels: each [data-stack] child is sticky; as the next panel
 * slides over, the current one recedes slightly. Pure CSS handles the
 * sticking; this only adds the recede.
 */
export const initStack = (root = document) => {
  if (prefersReducedMotion()) return;
  root.querySelectorAll('[data-stack]').forEach((stack) => {
    const panels = [...stack.children];
    const update = () => {
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        const inner = panel.firstElementChild;
        if (!next || !inner) return;
        const r = next.getBoundingClientRect();
        const h = window.innerHeight;
        const p = Math.min(1, Math.max(0, 1 - r.top / h)); // 0 → next at bottom, 1 → covering
        inner.style.transform = `scale(${(1 - p * 0.06).toFixed(4)})`;
        inner.style.filter = `brightness(${(1 - p * 0.55).toFixed(3)})`;
      });
    };
    scrollHandlers.add(update);
    update();
  });
};

export const initMotion = (root) => {
  initReveals(root);
  initParallax(root);
  initStack(root);
};
