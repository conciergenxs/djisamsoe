import { html, $, prefersReducedMotion, lite, announce } from '../lib/dom.js';
import { subscribe, play, pause, toggle, seek, skip, getState } from '../lib/player.js';
import { seekLine, mountSeekLine } from './seekline.js';
import { photo, clock, day } from '../lib/format.js';
import { CHANNELS, findItem } from '../data/awave.js';
import { heroStamp } from './brand.js';
import { ICON } from './ui.js';

/**
 * Podcasts open in a full-screen video player; playlists keep the bar.
 *
 * - The episode's picture flies from where it was clicked (hero, list row,
 *   card) into the frame and locks in through the same ripple the banner uses.
 * - The room takes on the video's colour: a tiny copy of the frame, blurred,
 *   lights the backdrop.
 * - The timeline is a signal line: played in red, still to come in white.
 * - While it plays, everything but the picture fades after a moment of
 *   stillness and comes back on any movement.
 * - Space or K plays and pauses, arrows skip 15 s, F goes full screen, Esc
 *   closes. Closing pauses and hands focus back to the button that opened it.
 *
 * The clips are short and loop under the episode's clock; once the real
 * episode files are in, a video as long as the episode follows the clock.
 */

const X = html`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const FS = html`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BACK = html`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 3.5v4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="15.2" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" font-family="Oswald, sans-serif">15</text></svg>`;
const FWD = html`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20 3.5v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="15.2" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" font-family="Oswald, sans-serif">15</text></svg>`;

const words = (s, step, base) => s.split(' ').map((w, k) => html`${k ? ' ' : ''}<span class="w"><i style="--d:${base + k * step}">${w}</i></span>`);

const view = (e) => {
  const c = CHANNELS.find((x) => x.id === e.channelId);
  return html`
  <div class="wt" role="dialog" aria-modal="true" aria-labelledby="wt-title">
    <svg class="wt-fx" width="0" height="0" aria-hidden="true" focusable="false"><filter id="wt-lock" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0016 0.026" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
    <canvas class="wt-amb" width="48" height="27" aria-hidden="true"></canvas>
    <div class="wt-top wt-ui">
      ${heroStamp(c)}
      <time class="wt-no" datetime="${e.released}">${day(e.released)}</time>
      <button type="button" class="wt-x" aria-label="Tutup video">${X}</button>
    </div>
    <div class="wt-stage">
      <div class="wt-frame">
        <video class="wt-v" src="${e.video}" poster="${photo(e.photo, 1600, 900)}" muted loop playsinline preload="auto" aria-hidden="true"></video>
        <button type="button" class="wt-hit" aria-label="Putar atau jeda"></button>
        <span class="wt-bezel" aria-hidden="true">${ICON.play}${ICON.pause}</span>
      </div>
    </div>
    <div class="wt-foot wt-ui">
      <div class="wt-info">
        <div class="wt-head">
          <h2 id="wt-title" class="wt-t">${words(e.title, 50, 380)}</h2>
        </div>
        <p class="wt-d">${e.desc}</p>
      </div>
      <div class="wt-bar">
        <div class="wt-ctl">
          <button type="button" class="wt-skip" data-dir="-1" aria-label="Mundur 15 detik">${BACK}</button>
          <button type="button" class="wt-toggle" aria-label="Putar">${ICON.play}${ICON.pause}</button>
          <button type="button" class="wt-skip" data-dir="1" aria-label="Maju 15 detik">${FWD}</button>
        </div>
        <span class="wt-now">0:00</span>
        <div class="wt-line">
          ${seekLine(html`<input class="wt-range sk-range" type="range" min="0" max="${e.duration}" step="1" value="0" aria-label="Posisi video" />`)}
          <span class="wt-tip" aria-hidden="true"></span>
        </div>
        <span class="wt-dur">${clock(e.duration)}</span>
        <button type="button" class="wt-fs" aria-label="Layar penuh">${FS}</button>
      </div>
    </div>
  </div>`;
};

export const mountWatch = () => {
  const host = document.createElement('div');
  host.id = 'am-watch';
  document.body.append(host);
  const reduced = prefersReducedMotion();

  let el = null; // the open player
  let item = null;
  let opener = null;
  let unsub = null;
  let raf = 0;
  let idleT = 0;
  let closing = false;

  const outCubic = (t) => 1 - (1 - t) ** 3;

  // Where the picture comes from: the photo next to the button that was pressed.
  const sourceRect = (b) => {
    if (!b) return null;
    const pick = [
      b.closest('.bn') && $('.bn-bg img.on', b.closest('.bn')),
      b.closest('.nl-r') && document.querySelector('.nl-fl.is-on'),
      b.closest('[data-item]') && $('img', b.closest('[data-item]')),
      b.closest('.ft, article, section') && $('img', b.closest('.ft, article, section')),
    ].find((x) => x && x.getBoundingClientRect().width > 8);
    if (!pick) return null;
    const img = pick.tagName === 'IMG' ? pick : $('img', pick);
    return { rect: pick.getBoundingClientRect(), src: img?.currentSrc || img?.src || '' };
  };

  const open = (id, b) => {
    const e = findItem(id);
    if (!e || e.kind !== 'episode') return;
    if (el) { if (item.id !== id) { teardown(); } else { play(id); return; } }
    item = e;
    opener = b || document.activeElement;
    const from = sourceRect(b);
    host.innerHTML = view(e).toString();
    el = host.firstElementChild;
    // The picture that was clicked fills the frame until the video is ready.
    if (from?.src) $('.wt-frame', el).style.background = `#000 url("${from.src}") center / cover`;
    document.documentElement.classList.add('has-watch');
    wire();
    play(id);
    enter(from);
    $('.wt-toggle', el).focus({ preventScroll: true });
    announce(`Memutar video ${e.title}`);
  };

  // The frame flies in from the photo that was clicked and locks in.
  const enter = (from) => {
    const frame = $('.wt-frame', el);
    el.classList.add('is-in');
    if (reduced) return;
    const to = frame.getBoundingClientRect();
    const disp = $('#wt-lock feDisplacementMap', el);
    let dx = 0; let dy = 0; let sx = 0.9; let sy = 0.9;
    const r = from?.rect;
    if (r && to.width) {
      dx = r.left + r.width / 2 - (to.left + to.width / 2);
      dy = r.top + r.height / 2 - (to.top + to.height / 2);
      sx = r.width / to.width;
      sy = r.height / to.height;
    }
    // The ripple over a playing video is desktop only; touch gets the fly-in alone.
    const wave = !lite();
    if (wave) frame.style.filter = 'url(#wt-lock)';
    frame.style.willChange = 'transform';
    const t0 = performance.now();
    const step = (now) => {
      if (!el) return;
      const p = Math.min(1, (now - t0) / 900);
      const k = outCubic(p);
      frame.style.transform = `translate(${dx * (1 - k)}px, ${dy * (1 - k)}px) scale(${sx + (1 - sx) * k}, ${sy + (1 - sy) * k})`;
      if (wave) disp.setAttribute('scale', ((1 - k) * 120).toFixed(1));
      if (p < 1) requestAnimationFrame(step);
      else { frame.style.transform = ''; frame.style.filter = ''; frame.style.willChange = ''; }
    };
    requestAnimationFrame(step);
  };

  const teardown = () => {
    cancelAnimationFrame(raf);
    clearTimeout(idleT);
    unsub?.();
    unsub = null;
    document.removeEventListener('keydown', onKey, true);
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    host.innerHTML = '';
    el = null;
    item = null;
    document.documentElement.classList.remove('has-watch');
  };

  const close = () => {
    if (!el || closing) return;
    closing = true;
    if (getState().item?.id === item.id && getState().playing) pause();
    const back = opener;
    const done = () => { closing = false; teardown(); back?.focus?.({ preventScroll: true }); };
    if (reduced) { done(); return; }
    el.classList.add('is-out');
    setTimeout(done, 380);
  };

  // Keyboard: player shortcuts, Esc, and focus kept inside.
  const onKey = (e) => {
    if (!el) return;
    const tag = e.target.tagName;
    if (e.key === 'Escape') { e.preventDefault(); if (document.fullscreenElement) document.exitFullscreen(); else close(); return; }
    if (e.key === 'Tab') {
      const f = [...el.querySelectorAll('button, a[href], input')].filter((x) => x.offsetParent);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      wake();
      return;
    }
    if (tag === 'INPUT' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { wake(); return; }
    if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
      if (tag === 'BUTTON' && e.key === ' ') return;
      e.preventDefault(); toggle(item.id); flash(); wake();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); skip(e.key === 'ArrowLeft' ? -1 : 1); wake();
    } else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); fullscreen(); }
  };

  const fullscreen = () => {
    const v = $('.wt-v', el);
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.();
  };

  // A play/pause mark that blooms in the middle of the picture.
  const flash = () => {
    const bz = $('.wt-bezel', el);
    bz.classList.remove('is-on');
    void bz.offsetWidth;
    bz.classList.add('is-on');
  };

  // Stillness while playing hides the interface; any movement brings it back.
  const wake = () => {
    if (!el) return;
    el.classList.remove('is-idle');
    clearTimeout(idleT);
    idleT = setTimeout(() => { if (el && getState().playing && !el.matches(':has(.wt-bar:hover, .wt-top:hover, :focus-visible)')) el.classList.add('is-idle'); }, 2600);
  };

  function wire() {
    const v = $('.wt-v', el);
    const range = $('.wt-range', el);
    const tip = $('.wt-tip', el);
    const amb = $('.wt-amb', el);
    const ax = amb.getContext('2d', { willReadFrequently: false });
    const sk = mountSeekLine($('.sk', el));

    $('.wt-x', el).addEventListener('click', close);
    $('.wt-toggle', el).addEventListener('click', () => { toggle(item.id); wake(); });
    $('.wt-hit', el).addEventListener('click', () => { toggle(item.id); flash(); wake(); });
    $('.wt-hit', el).addEventListener('dblclick', fullscreen);
    el.querySelectorAll('.wt-skip').forEach((b) => b.addEventListener('click', () => { skip(Number(b.dataset.dir)); wake(); }));
    $('.wt-fs', el).addEventListener('click', fullscreen);
    range.addEventListener('input', () => seek(Number(range.value)));
    el.addEventListener('pointermove', wake);
    el.addEventListener('pointerdown', wake);
    el.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('keydown', onKey, true);

    // Hover time on the timeline.
    const line = $('.wt-line', el);
    line.addEventListener('pointermove', (e) => {
      const r = line.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      tip.textContent = clock(p * item.duration);
      tip.style.left = `${p * 100}%`;
      line.classList.add('is-hover');
    });
    line.addEventListener('pointerleave', () => line.classList.remove('is-hover'));

    // Follow the player's clock.
    let playing = false;
    unsub = subscribe((s) => {
      if (!el || s.item?.id !== item.id) return;
      if (s.playing !== playing) {
        playing = s.playing;
        el.classList.toggle('is-playing', playing);
        $('.wt-toggle', el).setAttribute('aria-label', playing ? 'Jeda' : 'Putar');
        if (playing) { v.play().catch(() => {}); wake(); } else { v.pause(); el.classList.remove('is-idle'); }
      }
      // A full-length episode video follows the clock exactly.
      if (v.duration && v.duration >= item.duration - 2 && Math.abs(v.currentTime - s.pos) > 1.5) v.currentTime = s.pos;
      sk.set(s.pos, item.duration, s.playing);
      if (document.activeElement !== range) range.value = String(Math.floor(s.pos));
      range.setAttribute('aria-valuetext', `${clock(s.pos)} dari ${clock(item.duration)}`);
      $('.wt-now', el).textContent = clock(s.pos);
      if (s.pos >= item.duration) el.classList.remove('is-idle');
    });

    // The room's light takes the picture's colour (the seek line runs itself).
    let lastAmb = 0;
    const frame = (now) => {
      if (!el) { sk.stop(); return; }
      // the room takes the picture's colour (a few times a second)
      if (now - lastAmb > 140 && v.readyState >= 2) {
        lastAmb = now;
        try { ax.drawImage(v, 0, 0, 48, 27); amb.classList.add('is-on'); } catch { /* not ready */ }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  // Podcasts open here instead of the bar. Capture phase, so this runs
  // before the bar's own handler.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-play]');
    if (!b || b.closest('.wt')) return;
    const it = findItem(b.dataset.play);
    if (!it || it.kind !== 'episode') return;
    e.stopImmediatePropagation();
    e.preventDefault();
    open(it.id, b);
  }, true);

  // Leaving the page closes the player.
  window.addEventListener('popstate', () => { if (el) teardown(); });
};
