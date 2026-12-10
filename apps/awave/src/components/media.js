import { html, $, $$, lite } from '../lib/dom.js';
import { CHANNELS, TOPICS, findItem } from '../data/awave.js';
import { photo, day } from '../lib/format.js';
import { playBtn, ftTag } from './ui.js';
import { subscribe } from '../lib/player.js';
import { mark } from './brand.js';

/**
 * Podcasts and playlists, as cards (the /podcast and /playlist pages) and as
 * the landing's New on A Wave list.
 *
 * Card: a 16:9 picture for a podcast; a record sleeve with its vinyl peeking
 * out for a playlist. The channel's stamp sits top-right on the picture;
 * under it the release date, the title and the facts. Hovering sends one
 * wave through the picture; a playlist's vinyl slides out and spins.
 */

const BPM = { energi: 128, naik: 112, fokus: 96, santai: 84 };
const channel = (id) => CHANNELS.find((c) => c.id === id);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const stamp = (item) => html`<a class="nc-ch" href="/${item.channelId}${item.kind === 'episode' ? '' : '?tab=playlists'}">${mark(channel(item.channelId))}</a>`;

/** An SVG displacement filter: horizontal bands of noise that bend the picture. */
export const waveFilter = (id, cls = 'nc-fx', oct = 2) => html`<svg class="${cls}" aria-hidden="true" focusable="false"><filter id="${id}" x="-5%" y="-25%" width="110%" height="150%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0016 0.026" numOctaves="${oct}" seed="${id.length}"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;

/* ---------- cards ---------- */

const pic = (item, w, h) => html`<img class="nc-img" src="${photo(item.photo, w, h)}" alt="" loading="lazy" />`;

const card = (item, facts) => {
  const pod = item.kind === 'episode';
  return html`
  <article class="nc nc--${pod ? 'pod' : 'pl'}" data-item="${item.id}">
    ${pod ? html`
    <div class="nc-media">${pic(item, 960, 540)}${waveFilter(`rp-${item.id}`)}${stamp(item)}${playBtn(item)}</div>` : html`
    <div class="nc-media nc-media--vinyl">
      <div class="nc-disc" aria-hidden="true"><span class="nc-groove" style="--spin:${(60 / (BPM[item.mood] || 104)) * 4}s"><span class="nc-lbl" style="background-image:url(${photo(item.photo, 240, 240)})"></span></span></div>
      <div class="nc-sleeve">${pic(item, 720, 720)}${stamp(item)}${playBtn(item)}</div>
      ${waveFilter(`rp-${item.id}`)}
    </div>`}
    <div class="nc-body">
      ${pod ? '' : html`<p class="nc-meta"><time datetime="${item.released}">${day(item.released)}</time></p>`}
      <h4 class="nc-t">${item.title}</h4>
      <ul class="nc-tags">${pod ? ftTag(item.guest) : ''}${facts.map((f) => html`<li>${f}</li>`)}</ul>
    </div>
  </article>`;
};

/** A playlist's sleeve and vinyl alone (the channel page sets its words beside it). */
export const vinyl = (p) => html`
  <div class="nc nc--pl nc--cover" data-item="${p.id}">
    <div class="nc-media nc-media--vinyl">
      <div class="nc-disc" aria-hidden="true"><span class="nc-groove" style="--spin:${(60 / (BPM[p.mood] || 104)) * 4}s"><span class="nc-lbl" style="background-image:url(${photo(p.photo, 240, 240)})"></span></span></div>
      <div class="nc-sleeve">${pic(p, 720, 720)}${playBtn(p)}</div>
      ${waveFilter(`rp-${p.id}`)}
    </div>
  </div>`;

/* A podcast: its title, then its guest star and length as tags. */
export const podCard = (e) => card(e, [`${Math.round(e.duration / 60)} menit`]);
export const plCard = (p) => card(p, [`${p.tracks.length} lagu`, `${Math.round(p.duration / 60)} menit`]);

/** Clicking a card plays it; hovering sends one wave through its picture. */
export const mountMediaCards = (root) => {
  const cards = $$('.nc', root);
  const ripple = (el) => {
    const img = $('.nc-img', el);
    const disp = $('feDisplacementMap', el);
    const turb = $('feTurbulence', el);
    if (!img || !disp || still() || lite()) return;
    cancelAnimationFrame(el.rpRaf);
    img.style.filter = `url(#${disp.parentNode.id})`;
    el.classList.add('is-rippling');
    let t0;
    const step = (now) => {
      t0 ??= now;
      const p = Math.min(1, (now - t0) / 1200);
      disp.setAttribute('scale', (Math.sin(p * Math.PI) * 42).toFixed(1));
      turb.setAttribute('baseFrequency', `0.0016 ${(0.026 + p * 0.012).toFixed(4)}`);
      if (p < 1) el.rpRaf = requestAnimationFrame(step);
      else { disp.setAttribute('scale', '0'); img.style.filter = ''; el.classList.remove('is-rippling'); }
    };
    el.rpRaf = requestAnimationFrame(step);
  };
  cards.forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      $('.pb', el).click();
    });
    el.addEventListener('mouseenter', () => ripple(el));
  });
  return () => cards.forEach((el) => cancelAnimationFrame(el.rpRaf));
};

/* ---------- New on A Wave: the list ---------- */

/*
 * One list of everything new, podcasts and playlists mixed, newest first.
 * Each row says only what it is: the title, Podcast or Playlist, and the
 * channel's stamp.
 *
 * The idea: you make the wave. At rest the list is still, a radio between
 * shows. The pointer is the transmitter: over a row, its picture comes up
 * behind the title and follows the pointer, and one wave runs through both
 * picture and title, bending them in horizontal bands like a signal through
 * interference. The faster you move, the stronger the wave; stop, and it
 * dies back to a clean line. Only the row that's playing keeps a wave in its
 * title by itself, because it's the one on air.
 */

// The kind, as a small tag with a mark that moves only when the row is hot
// or playing: a record that spins for a playlist, a voice meter for a podcast.
const kindTag = (pod) => (pod
  ? html`<span class="nl-k nl-k--pod"><i class="nl-g" aria-hidden="true"><b></b><b></b><b></b><b></b></i>Podcast</span>`
  : html`<span class="nl-k nl-k--pl"><i class="nl-g" aria-hidden="true"></i>Playlist</span>`);

// On a channel page every row is an episode of that channel, so the row
// carries its facts (topic, release date, length) instead of kind and stamp, and
// has no way out to the channel it is already on.
const nlFacts = (e) => html`<div class="nl-m">${e.topic ? html`<span class="nl-k">${TOPICS[e.topic]}</span>` : ''}<ul class="nc-tags nl-f"><li><time datetime="${e.released}">${day(e.released)}</time></li><li>${Math.round(e.duration / 60)} menit</li></ul></div>`;

const nlRow = (item, i, inChannel) => {
  const pod = item.kind === 'episode';
  if (inChannel) return html`
  <li class="nl-r" data-item="${item.id}" style="--i:${i}">
    <span class="nl-i"><span class="nl-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${playBtn(item)}</span>
    <img class="nl-th" src="${photo(item.photo, 160, 160)}" alt="" loading="lazy" />
    <h3 class="nl-t" title="${item.title}">${item.title}</h3>
    ${nlFacts(item)}
    ${waveFilter(`nlt-${item.id}`, 'nc-fx', 1)}
  </li>`;
  return html`
  <li class="nl-r" data-item="${item.id}" style="--i:${i}">
    <span class="nl-i"><span class="nl-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${playBtn(item)}</span>
    <img class="nl-th" src="${photo(item.photo, 160, 160)}" alt="" loading="lazy" />
    <h3 class="nl-t" title="${item.title}">${item.title}</h3>
    <div class="nl-m">${kindTag(pod)}${stamp(item)}</div>
    <a class="nl-go" href="/${item.channelId}${pod ? '' : '?tab=playlists'}" aria-label="Buka ${item.title} di channel ${channel(item.channelId)?.name || ''}"><svg viewBox="0 0 18 14" aria-hidden="true" focusable="false"><path d="M0 7H16M10.5 1.5L16 7L10.5 12.5"/></svg></a>
    ${waveFilter(`nlt-${item.id}`, 'nc-fx', 1)}
  </li>`;
};

export const newList = (items, { inChannel = false } = {}) => html`<ol class="nl${inChannel ? ' nl--ch' : ''}">${items.map((x, i) => nlRow(x, i, inChannel))}</ol>`;

export const mountNewList = (root) => {
  const list = $('.nl', root);
  if (!list) return () => {};
  const rows = $$('.nl-r', list).map((el) => ({
    el, item: findItem(el.dataset.item), t: $('.nl-t', el),
    disp: $('feDisplacementMap', el), turb: $('feTurbulence', el), fid: `nlt-${el.dataset.item}`, amp: 0, on: false,
  }));
  rows.forEach((r) => r.el.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    $('.pb', r.el).click();
  }));

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const calm = still();

  // The follower: two pictures so the next can fade over the last. A
  // podcast shows its thumbnail; a playlist its cover, the sleeve with the
  // vinyl peeking out as on its card.
  let fl = null; let flIn = null; let imgs = []; let disp = null; let turb = null; let disc = null; let lbl = null;
  if (fine) {
    fl = document.createElement('div');
    fl.className = 'nl-fl';
    fl.setAttribute('aria-hidden', 'true');
    fl.innerHTML = `<div class="nl-fl-disc"><span class="nc-groove"><span class="nc-lbl"></span></span></div><div class="nl-fl-in"><img alt="" /><img alt="" /></div>${waveFilter('nl-wave', 'nl-fx')}`;
    list.append(fl);
    imgs = $$('img', fl);
    flIn = $('.nl-fl-in', fl);
    disc = $('.nc-groove', fl);
    lbl = $('.nc-lbl', fl);
    disp = $('feDisplacementMap', fl);
    turb = $('feTurbulence', fl);
  }
  let top = 0; let shown = null;
  const show = (r) => {
    if (!fl || shown === r) return;
    shown = r;
    const pod = r.item.kind === 'episode';
    fl.dataset.kind = pod ? 'pod' : 'pl';
    top = 1 - top;
    imgs[top].src = photo(r.item.photo, pod ? 640 : 480, pod ? 360 : 480);
    if (!pod) {
      lbl.style.backgroundImage = `url(${photo(r.item.photo, 240, 240)})`;
      disc.style.setProperty('--spin', `${(60 / (BPM[r.item.mood] || 104)) * 4}s`);
    }
    imgs[top].classList.add('on');
    imgs[1 - top].classList.remove('on');
  };

  let hot = null;
  let px = -1e4; let py = -1e4; let fx = 0; let fy = 0; let speed = 0;
  let playing = null;
  let raf = 0;

  // One wave, shared by picture and title: bands of noise that drift.
  const bands = (t, k) => `0.0018 ${(0.024 + Math.sin(t * 1.4 + k) * 0.007).toFixed(4)}`;

  // The picture's outline: each side bows inward and carries a slow wave
  // that drifts, like the title's. Corners stay put, so it reads as a
  // picture whose edges ripple, not a blob.
  const SEG = 40;
  const outline = (w, h, t, a, c) => {
    const pts = [];
    const side = (x0, y0, x1, y1, nx, ny, k, ph) => {
      for (let i = 0; i < SEG; i++) {
        const u = i / SEG;
        const bow = Math.sin(Math.PI * u);
        const off = bow * (c + a * Math.sin(u * Math.PI * 2 * k + ph));
        pts.push(`${(x0 + (x1 - x0) * u + nx * off).toFixed(1)} ${(y0 + (y1 - y0) * u + ny * off).toFixed(1)}`);
      }
    };
    side(0, 0, w, 0, 0, 1, 2, t * 2.2);
    side(w, 0, w, h, -1, 0, 1.5, t * 1.9 + 1.3);
    side(w, h, 0, h, 0, -1, 2, t * 2.1 + 2.6);
    side(0, h, 0, 0, 1, 0, 1.5, t * 2.4 + 3.9);
    return `path('M${pts.join('L')}Z')`;
  };

  const frame = (now) => {
    raf = 0;
    const t = now / 1000;
    const dx = px - fx; const dy = py - fy;
    fx += dx * 0.17; fy += dy * 0.17;
    speed += (Math.min(80, Math.hypot(dx, dy)) - speed) * 0.12;
    let busy = false;
    rows.forEach((r, i) => {
      // Strength: the pointer's speed on the hot row, a steady signal on the
      // row that plays, nothing elsewhere.
      const want = r === hot ? 11 + Math.min(60, speed) * 0.2 : r === playing && fine ? 10 : 0;
      r.amp += (want - r.amp) * (want > r.amp ? 0.22 : 0.07);
      if (r.amp < 0.15 && want === 0) {
        if (r.on) { r.t.style.filter = ''; r.disp.setAttribute('scale', '0'); r.on = false; }
        return;
      }
      busy = true;
      if (!r.on) { r.t.style.filter = `url(#${r.fid})`; r.on = true; }
      r.disp.setAttribute('scale', r.amp.toFixed(1));
      r.turb.setAttribute('baseFrequency', bands(t, i));
    });
    if (fl) {
      const a = hot ? hot.amp : 0;
      // Concave by about 3% of the short side; a light ripple that grows a little with the wave.
      const w = flIn.offsetWidth; const h = flIn.offsetHeight;
      if (w && h) flIn.style.clipPath = outline(w, h, t, 1.5 + Math.min(a, 25) * 0.12, Math.min(w, h) * 0.03);
      disp.setAttribute('scale', (8 + a * 1.3).toFixed(1));
      turb.setAttribute('baseFrequency', `0.0016 ${(0.03 + Math.sin(t * 1.6) * 0.008).toFixed(4)}`);
      const lb = list.getBoundingClientRect();
      fl.style.transform = `translate3d(${(fx - lb.left).toFixed(1)}px, ${(fy - lb.top).toFixed(1)}px, 0) rotate(${Math.max(-6, Math.min(6, dx * 0.05)).toFixed(2)}deg)`;
      if (hot || Math.abs(dx) + Math.abs(dy) > 0.5) busy = true;
    }
    if (busy) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && !calm) raf = requestAnimationFrame(frame); };

  const setHot = (r) => {
    if (r === hot) return;
    if (!hot && r) { fx = px; fy = py; }
    hot = r;
    list.classList.toggle('is-hot', !!hot);
    rows.forEach((x) => x.el.classList.toggle('is-hot', x === hot));
    if (hot) show(hot); else shown = null;
    fl?.classList.toggle('is-on', !!hot);
  };
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    const el = e.target.closest('.nl-r');
    setHot((el && rows.find((x) => x.el === el)) || null);
    kick();
  };
  const leave = () => { setHot(null); kick(); };
  // The page can move under a pointer that doesn't: on scroll, look again at
  // what is under the last known pointer position.
  let mouse = false;
  const track = (e) => { if (e.pointerType === 'mouse') { mouse = true; px = e.clientX; py = e.clientY; } };
  let sraf = 0;
  const rescan = () => {
    sraf = 0;
    if (!mouse || !fine) return;
    const el = document.elementFromPoint(px, py)?.closest('.nl-r');
    setHot((el && list.contains(el) && rows.find((x) => x.el === el)) || null);
    kick();
  };
  const onScroll = () => { if (!sraf) sraf = requestAnimationFrame(rescan); };
  list.addEventListener('pointermove', move);
  list.addEventListener('pointerleave', leave);
  addEventListener('pointermove', track, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse = false; });
  addEventListener('scroll', onScroll, { passive: true });

  // Entrance: the first time the list comes into view its rows come in one
  // after another (rule drawn from the left, then the title rises, then the
  // tags). The delays are dropped afterwards so hover stays instant.
  let io = null;
  if (!calm && 'IntersectionObserver' in window) {
    list.classList.add('is-pre');
    io = new IntersectionObserver((en) => {
      if (!en.some((x) => x.isIntersecting)) return;
      io.disconnect();
      list.classList.add('is-in');
      setTimeout(() => list.classList.remove('is-pre', 'is-in'), 2200);
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    io.observe(list);
  }

  const stop = subscribe((s) => {
    const r = s.playing ? rows.find((x) => x.item?.id === s.item?.id) : null;
    if (r !== playing) { playing = r || null; kick(); }
  });

  return () => {
    stop();
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    removeEventListener('pointermove', track);
    cancelAnimationFrame(sraf);
    io?.disconnect();
    fl?.remove();
  };
};
