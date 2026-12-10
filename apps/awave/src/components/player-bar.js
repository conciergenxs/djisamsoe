import { html, $, $$, lite, announce } from '../lib/dom.js';
import { subscribe, toggle, play, pause, seek, skip, getState } from '../lib/player.js';
import { photo, clock, channelName } from '../lib/format.js';
import { ICON } from './ui.js';
import { seekLine, mountSeekLine } from './seekline.js';
import { openPlaylist } from './playlist-modal.js';

/**
 * The player bar fixed above the health warning, plus the global wiring that
 * makes every [data-play] button start, pause and reflect playback.
 *
 * The bar leads with the song: its title big, the artist and the playlist it
 * comes from underneath. The cover and those words are one button that opens
 * the playlist (the same modal as the channel page's). When the song changes,
 * its title tunes in like the headlines do. The seek line is the shared one
 * (seekline.js): a bar whose red part waves while the music plays.
 */

/* A title tunes in: a wave of noise runs through it and settles. */
const tuneIn = (el) => {
  const f = document.getElementById('pl-tune');
  if (!el || !f || lite() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const disp = f.querySelector('feDisplacementMap');
  const turb = f.querySelector('feTurbulence');
  cancelAnimationFrame(el.tuneRaf);
  el.style.filter = 'url(#pl-tune)';
  let t0;
  const step = (now) => {
    t0 ??= now;
    const k = Math.min(1, (now - t0) / 1100);
    disp.setAttribute('scale', ((1 - k) ** 2.2 * 16).toFixed(1));
    turb.setAttribute('baseFrequency', `0.002 ${(0.034 - k * 0.016).toFixed(4)}`);
    if (k < 1) el.tuneRaf = requestAnimationFrame(step); else el.style.filter = '';
  };
  el.tuneRaf = requestAnimationFrame(step);
};
export const mountPlayer = () => {
  const root = $('#am-player');

  // Any play button anywhere on the page.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-play]');
    if (!b) return;
    const track = b.dataset.track != null ? Number(b.dataset.track) : null;
    if (b.dataset.resume != null) play(b.dataset.play, { resume: true });
    else toggle(b.dataset.play, track != null ? { track } : undefined);
  });

  let shownId = null;
  let lastTrack = -1;
  const sync = (s) => {
    $$('[data-play]').forEach((b) => {
      const isItem = s.item?.id === b.dataset.play;
      const t = b.dataset.track;
      const on = isItem && s.playing && (t == null || s.track === Number(t));
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-label', `${on ? 'Jeda' : 'Putar'} ${b.dataset.label}`);
      const txt = b.querySelector('.pb-text');
      if (txt) txt.textContent = on ? txt.dataset.on : txt.dataset.off;
    });
    $$('[data-track-row]').forEach((r) => {
      const [id, i] = r.dataset.trackRow.split(':');
      r.classList.toggle('is-current', s.item?.id === id && s.track === Number(i));
    });
    $$('[data-item]').forEach((r) => r.classList.toggle('is-current', s.playing && s.item?.id === r.dataset.item));
    document.documentElement.classList.toggle('is-playing', s.playing);
    $$('[data-channel]').forEach((r) => r.classList.toggle('is-current', s.playing && s.item?.channelId === r.dataset.channel));
  };
  // Pages re-render parts of themselves (tabs, the hero monitor): resync then.
  document.addEventListener('awave:sync', () => sync(getState()));

  let wave = null;
  // Closed by the visitor: stays closed until something plays again (the
  // audio's own pause event arrives after the close and must not rebuild it).
  let closed = false;
  const hide = () => {
    wave?.stop();
    wave = null;
    root.innerHTML = '';
    shownId = null;
    document.documentElement.classList.remove('has-player');
  };

  subscribe((s) => {
    sync(s);
    if (!s.item) return;
    if (closed) { if (!s.playing) return; closed = false; }
    if (s.item.kind === 'episode') { if (shownId) hide(); return; }
    if (shownId !== s.item.id) { shownId = s.item.id; build(s); }
    // The song on: its title big, its artist and cover.
    if (s.item.tracks && s.track !== lastTrack) {
      const first = lastTrack === -1;
      lastTrack = s.track;
      const tr = s.item.tracks[s.track];
      $('.pl-song', root).textContent = tr.title;
      $('.pl-by', root).textContent = tr.artist;
      $('.pl-open', root).setAttribute('aria-label', `Buka playlist ${s.item.title}. Sekarang: ${tr.title}, ${tr.artist}`);
      if (!first) tuneIn($('.pl-title', root));
      if (s.playing) announce(`Sekarang: ${tr.title}, ${tr.artist}`);
    }
    const th = $('.pl-th', root);
    if (s.cover && th.getAttribute('src') !== s.cover) th.src = s.cover;
    const tg = $('.pl-toggle', root);
    tg.setAttribute('aria-label', s.playing ? 'Jeda' : 'Putar');
    tg.classList.toggle('is-on', s.playing);
    tg.classList.toggle('is-loading', s.playing && s.loading);
    const len = s.len || s.item.duration;
    const range = $('.pl-range', root);
    range.max = String(Math.round(len));
    if (document.activeElement !== range) range.value = String(s.pos);
    range.setAttribute('aria-valuetext', `${clock(s.pos)} dari ${clock(len)}`);
    wave?.set(s.pos, len, s.playing && !s.loading);
    $('.pl-now', root).textContent = clock(s.pos);
    $('.pl-dur', root).textContent = clock(len);
  });

  function build(s) {
    const it = s.item;
    lastTrack = -1;
    root.innerHTML = html`
    <section class="pl" aria-label="Pemutar A Wave">
      <button type="button" class="pl-open" aria-label="Buka playlist ${it.title}">
        <img class="pl-th" src="${photo(it.photo, 120, 120)}" alt="" width="56" height="56" />
        <span class="pl-info">
          <span class="pl-title"><span class="pl-song">${it.title}</span></span>
          <span class="pl-sub"><span class="pl-by">${channelName(it.channelId)}</span><span class="pl-from">${it.title}</span></span>
        </span>
      </button>
      <div class="pl-ctl">
        <button type="button" class="pl-skip" data-dir="-1" aria-label="${it.tracks ? 'Lagu sebelumnya' : 'Mundur 15 detik'}">${ICON.prev}</button>
        <button type="button" class="pl-toggle" aria-label="Putar">${ICON.play}${ICON.pause}</button>
        <button type="button" class="pl-skip" data-dir="1" aria-label="${it.tracks ? 'Lagu berikutnya' : 'Maju 15 detik'}">${ICON.next}</button>
      </div>
      <div class="pl-seek">
        <span class="pl-now">0:00</span>
        ${seekLine(html`<input class="pl-range sk-range" type="range" min="0" max="${Math.round(s.len || it.duration)}" step="any" value="0" aria-label="Posisi lagu" />`)}
        <span class="pl-dur">${clock(s.len || it.duration)}</span>
      </div>
      <svg class="nc-fx" aria-hidden="true" focusable="false"><filter id="pl-tune" x="-4%" y="-40%" width="108%" height="180%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.002 0.03" numOctaves="1" seed="7"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
      <button type="button" class="pl-close" aria-label="Tutup pemutar"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </section>`;
    document.documentElement.classList.add('has-player');
    wave = mountSeekLine($('.sk', root));
    $('.pl-open', root).addEventListener('click', (e) => openPlaylist(getState().item, e.currentTarget));
    $('.pl-toggle', root).addEventListener('click', () => toggle(getState().item.id));
    $$('.pl-skip', root).forEach((b) => b.addEventListener('click', () => skip(Number(b.dataset.dir))));
    $('.pl-range', root).addEventListener('input', (e) => seek(Number(e.target.value)));
    $('.pl-close', root).addEventListener('click', () => { closed = true; hide(); pause(); });
  }
};
