/**
 * Smooth wheel scrolling, so the scroll-driven transitions (the sheets, the
 * rulers, the cards) can be seen even when someone scrolls fast.
 *
 * Only the mouse wheel and trackpad are smoothed: each wheel step moves a
 * target a little less far than native, and the page glides to it. The glide
 * is short, so the page still answers right away and never feels heavy.
 * Touch, keyboard, the scrollbar and scrolling done by the app (route changes)
 * stay native; when one of those moves the page, the glide hands over.
 */

const STEP = 0.75; // share of the native wheel distance
const EASE = 0.07; // share of the remaining distance covered per 60 fps frame (about 0.6 s to settle)

// Is there something under the pointer that should scroll by itself?
const ownScroller = (el, dy) => {
  for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    const s = getComputedStyle(el);
    if (!/(auto|scroll)/.test(s.overflowY) || el.scrollHeight <= el.clientHeight) continue;
    if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
  }
  return false;
};

export const initSmoothScroll = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const root = document.documentElement;
  let target = scrollY;
  let current = scrollY;
  let set = scrollY; // where this module last put the page
  let raf = 0;
  let last = 0;

  const max = () => root.scrollHeight - innerHeight;

  const frame = (now) => {
    const dt = last ? Math.min(64, now - last) : 16.7;
    last = now;
    const k = 1 - (1 - EASE) ** (dt / 16.7);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.5) current = target;
    set = Math.round(current * 100) / 100;
    scrollTo(0, set);
    if (current !== target) raf = requestAnimationFrame(frame);
    else { raf = 0; last = 0; }
  };

  const onWheel = (e) => {
    if (e.ctrlKey || e.defaultPrevented || root.classList.contains('has-watch') || root.classList.contains('has-modal')) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (ownScroller(e.target, e.deltaY)) return;
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= innerHeight;
    e.preventDefault();
    if (!raf) { current = scrollY; target = scrollY; }
    target = Math.max(0, Math.min(max(), target + dy * STEP));
    if (!raf) raf = requestAnimationFrame(frame);
  };

  // Something else moved the page (keys, scrollbar, a route change):
  // stop gliding and start from where the page now is.
  const onScroll = () => {
    if (Math.abs(scrollY - set) <= 2) return;
    cancelAnimationFrame(raf);
    raf = 0; last = 0;
    target = current = set = scrollY;
  };

  addEventListener('wheel', onWheel, { passive: false });
  addEventListener('scroll', onScroll, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('wheel', onWheel);
    removeEventListener('scroll', onScroll);
  };
};
