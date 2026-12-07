/* Shared by the homepage pillars and the restaurant menu: a deck of prints
   laid on a table (markup: [data-deck] > .poster > .poster-link). */
import { prefersReducedMotion } from '../lib/dom.js';

/* Deck hover.
   The active print is chosen from the pointer's position along the deck,
   measured against each print's resting place (offsetLeft ignores the hover
   transforms). Hit-testing the moving prints themselves made them flicker:
   a neighbour sliding aside would slip out from under the pointer, lose the
   hover, slide back, and so on. Leaving the deck releases the active print
   after a short pause, so crossing the gap between prints never resets them.
   On a fine pointer the active print also tilts toward the pointer and a
   soft light follows it. Keyboard focus activates a print the same way. */
export const mountDeck = (root) => {
  const deck = root.querySelector('[data-deck]');
  if (!deck) return () => {};
  const cards = [...deck.querySelectorAll('.poster')];
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion();
  let active = null;
  let release = 0;

  const setActive = (card) => {
    clearTimeout(release);
    if (card === active) return;
    active = card;
    cards.forEach((c) => c.classList.toggle('is-active', c === card));
    deck.classList.toggle('has-active', !!card);
    if (!card) tilt.forEach((t) => { t.tx = 0; t.ty = 0; });
    kick();
  };
  const releaseSoon = () => { clearTimeout(release); release = setTimeout(() => setActive(null), 160); };

  // Tilt and light, eased per frame.
  const tilt = new Map(cards.map((c) => [c, { el: c.querySelector('.poster-link'), x: 0, y: 0, tx: 0, ty: 0 }]));
  let raf = 0;
  const loop = () => {
    raf = 0;
    let moving = false;
    tilt.forEach((t) => {
      t.x += (t.tx - t.x) * 0.1;
      t.y += (t.ty - t.y) * 0.1;
      if (Math.abs(t.tx - t.x) > 0.001 || Math.abs(t.ty - t.y) > 0.001) moving = true;
      t.el.style.setProperty('--tilt-x', `${(t.y * -5).toFixed(3)}deg`);
      t.el.style.setProperty('--tilt-y', `${(t.x * 6).toFixed(3)}deg`);
      t.el.style.setProperty('--gx', `${((t.x + 1) * 50).toFixed(2)}%`);
      t.el.style.setProperty('--gy', `${((t.y + 1) * 50).toFixed(2)}%`);
    });
    if (moving) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (fine && !raf) raf = requestAnimationFrame(loop); };

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = deck.getBoundingClientRect();
    const x = e.clientX - box.left + deck.scrollLeft;
    // Nearest print by its resting centre.
    let best = null;
    let bestD = Infinity;
    cards.forEach((c) => {
      const d = Math.abs(x - (c.offsetLeft + c.offsetWidth / 2));
      if (d < bestD) { bestD = d; best = c; }
    });
    const inside = best && bestD < best.offsetWidth * 0.62;
    if (!inside) { releaseSoon(); return; }
    setActive(best);
    if (!fine) return;
    const t = tilt.get(best);
    const r = t.el.getBoundingClientRect();
    t.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    t.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    tilt.forEach((o, c) => { if (c !== best) { o.tx = 0; o.ty = 0; } });
    kick();
  };
  const onLeave = () => releaseSoon();
  const onFocusIn = (e) => setActive(e.target.closest('.poster'));
  const onFocusOut = (e) => { if (!deck.contains(e.relatedTarget)) setActive(null); };

  deck.addEventListener('pointermove', onMove);
  deck.addEventListener('pointerleave', onLeave);
  deck.addEventListener('focusin', onFocusIn);
  deck.addEventListener('focusout', onFocusOut);
  return () => { clearTimeout(release); cancelAnimationFrame(raf); };
};
