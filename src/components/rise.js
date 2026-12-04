import { prefersReducedMotion } from '../lib/dom.js';

/* Hero to the next section, driven by scroll (home and place pages).
   The hero stays pinned while the next section rises over it.
   - Hero: its copy lifts and fades as it is covered. Each line follows the
     scroll with its own easing lag (a lerp per line), so the lines part and
     settle one after another rather than moving as one block. The photograph
     zooms in a touch and dims underneath.
   - Next section: arrives in nine slats, like the banner's "bilah" change, tied
     to the scroll. The first slat rides the section's edge; each next one
     trails further (progress p^(1 + 0.3k)), and all of them land flat at the
     exact moment the section reaches the top of the screen. */
export const mountRise = (cover, next, lines) => {
  if (!cover || !next) return () => {};
  // Line the next section's texture up with the page's (both tile from the page top).
  const align = () => next.style.setProperty('--bg-y', `${-(next.getBoundingClientRect().top + scrollY)}px`);
  align();
  if (prefersReducedMotion()) {
    addEventListener('resize', align);
    return () => removeEventListener('resize', align);
  }
  const N = 9;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  // Each line: how far it lifts (share of the viewport) and how quickly it
  // catches up (lower = more lag).
  const LINES = lines.map((l) => ({ ...l, y: 0 }));
  let fade = 1;
  let p = 0; // 0: next section below the fold, 1: it covers the hero
  let raf = 0;

  const slats = () => {
    if (p >= 1) return 'none';
    if (p <= 0) return 'inset(100% 0 0 0)';
    // Deepest step (last slat, at its worst) is p - p^3.4 ≈ 0.42; scale so it
    // equals the section's top padding and never reaches the content.
    const room = (parseFloat(getComputedStyle(next).paddingTop) || innerHeight * 0.25) - 4; // keep clear of the frame hairline
    const pts = [];
    for (let k = 0; k < N; k += 1) {
      const y = Math.max(0, ((p - p ** (1 + 0.3 * k)) / 0.42) * room).toFixed(1);
      pts.push(`${((k / N) * 100).toFixed(3)}% ${y}px`, `${(((k + 1) / N) * 100).toFixed(3)}% ${y}px`);
    }
    return `polygon(${pts.join(',')},100% 100%,0% 100%)`;
  };

  const frame = () => {
    raf = 0;
    const vh = innerHeight;
    let moving = false;
    for (const l of LINES) {
      const goal = -p * l.depth * vh;
      // easeBack (optional): the lag on the way back down, so a stack of
      // lines can lead with its bottom line and never run into itself.
      l.y += (goal - l.y) * (goal > l.y ? (l.easeBack ?? l.ease) : l.ease);
      if (Math.abs(goal - l.y) > 0.2) moving = true; else l.y = goal;
      cover.style.setProperty(l.prop, `${l.y.toFixed(2)}px`);
    }
    const fadeGoal = 1 - smooth(clamp01((p - 0.25) / 0.65));
    fade += (fadeGoal - fade) * 0.1;
    if (Math.abs(fadeGoal - fade) > 0.002) moving = true; else fade = fadeGoal;
    cover.style.setProperty('--cover-fade', fade.toFixed(3));
    cover.style.setProperty('--cover-dim', (p * 0.65).toFixed(3));
    cover.style.setProperty('--cover-zoom', (1 + p * 0.08).toFixed(4));
    next.style.clipPath = slats();
    if (moving) raf = requestAnimationFrame(frame);
  };
  const onScroll = () => {
    const top = next.getBoundingClientRect().top;
    // Measured against the hero's own height, not the window: the hero is
    // shorter than the window (the parent site's warning bar sits below it),
    // so at rest the next section's top is exactly at the hero's bottom and p is 0.
    const h = cover.offsetHeight || innerHeight;
    p = clamp01((h - top) / h);
    next.style.clipPath = slats(); // geometry stays in step with the scroll
    // Fully covered: stop painting the hero underneath (no visible change;
    // opacity, not visibility, as the active slide sets its own visibility).
    cover.style.opacity = p >= 1 ? '0' : '';
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const onResize = () => { align(); onScroll(); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  onScroll();
  // The next section's photographs are lazy; fetch and decode them while the page is
  // idle, so the first pass of the slats never waits on an image.
  const warm = () => next.querySelectorAll('img').forEach((im) => { im.loading = 'eager'; im.decode?.().catch(() => {}); });
  const idle = window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 2500 }) : setTimeout(warm, 1200);
  return () => {
    (window.cancelIdleCallback || clearTimeout)(idle);
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    next.style.clipPath = '';
    cover.style.opacity = '';
  };
};
