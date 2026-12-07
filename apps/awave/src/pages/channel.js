import { html, $, $$, prefersReducedMotion } from '../lib/dom.js';
import { channel, episodesOf, playlistsOf, featuredEpisode } from '../data/awave.js';
import { photo, clock } from '../lib/format.js';
import { playBtn } from '../components/ui.js';
import { podCard, mountMediaCards, vinyl, waveFilter } from '../components/media.js';
import { subscribe } from '../lib/player.js';
import { initReveal } from '../lib/motion.js';
import * as notFound from './not-found.js';

/**
 * Channel page, like a streaming service's show page:
 * - Billboard: the latest episode, its clip running silently behind it, with
 *   the channel stamp, the question it explores, Play. A back pill returns to
 *   the landing. There is no channel switcher here.
 * - Tabs: two big words on a tuning scale; the red needle stands over yours.
 * - Podcasts: every episode as a card, four to a row. Hovering a card plays
 *   its clip in the picture, like a preview.
 * - Playlists: every playlist as a card (sleeve and vinyl), four to a row.
 *   A card opens the playlist in a modal, as music apps do: the cover and
 *   the facts on the left, the songs with their own album covers on the
 *   right. Play the whole playlist or any song.
 */

const words = (s, step, base) => s.split(' ').map((w, k) => html`${k ? ' ' : ''}<span class="w"><i style="--d:${base + k * step}">${w}</i></span>`);
const facts = (list, cls = '') => html`<ul class="nc-tags ${cls}">${list.map((f) => html`<li>${f}</li>`)}</ul>`;
const mins = (secs) => `${Math.round(secs / 60)} menit`;
const art = (id, px) => `https://cdn-images.dzcdn.net/images/cover/${id}/${px}x${px}-000000-80-0-0.jpg`;

const billboard = (c) => {
  const e = featuredEpisode(c.id);
  return html`
  <section class="chh" data-item="${e.id}" aria-labelledby="chh-title">
    <div class="chh-bg" aria-hidden="true">
      <img src="${photo(e.photo, 2000, 1250)}" alt="" />
      <video class="chh-v" muted loop playsinline preload="none" data-src="${e.video}"></video>
    </div>
    <a class="chh-back" href="/" data-back><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m14.5 6-6 6 6 6"/></svg><span>Kembali ke A Wave</span></a>
    <div class="chh-ld bn-in">
      <p class="chh-top bn-fade" style="--d:200"><span class="bn-k"><i>A Wave</i>${c.short}</span><span class="chh-new">Episode terbaru</span></p>
      <h1 id="chh-title" class="bn-t chh-t">${words(e.title, 55, 320)}</h1>
      <div class="chh-more bn-fade" style="--d:600"><div>
        ${facts([`Episode ${e.no}`, mins(e.duration)], 'chh-tags')}
        <p class="bn-d">${e.desc}</p>
      </div></div>
      <div class="bn-row bn-fade" style="--d:740">${playBtn(e, { cls: 'btn btn--w', text: 'Play episode' })}</div>
    </div>
  </section>`;
};

// Every channel shows all its episodes and playlists: no topic or mood filters.
const podcasts = (c) => html`
  <section class="ch-sec" aria-labelledby="eps-title">
    <div class="sec-head">
      <h2 id="eps-title" class="h3 ch-h rise" data-reveal>${words('Semua episode', 80, 0)}</h2>
    </div>
    <div class="eps">${episodesOf(c.id).map((e, i) => html`<div class="ep" data-video="${e.video}" style="--i:${i % 4}" data-reveal>${podCard(e)}${waveFilter(`ept-${e.id}`, 'nc-fx', 1)}</div>`)}</div>
  </section>`;

const songs = (p, playable) => html`
  <ol class="tl">${p.tracks.map((t, i) => html`
    <li class="tl-r" data-track-row="${p.id}:${i}">
      <span class="tl-n">${String(i + 1).padStart(2, '0')}</span>
      <img class="tl-art" src="${art(t.art, 112)}" alt="" loading="lazy" width="48" height="48" />
      <span class="tl-t"><b>${t.title}</b><span>${t.artist}</span></span>
      <span class="tl-d">${clock(t.duration)}</span>
      ${playable ? playBtn(p, { cls: 'pb pb--sm', track: i, label: `${t.title} oleh ${t.artist}` }) : ''}
    </li>`)}</ol>`;

const plFacts = (p) => [`${p.tracks.length} lagu`, mins(p.duration)];

const plCard = (p, i) => html`
  <article class="plc" data-pl="${p.id}" style="--i:${i % 4}" data-reveal>
    ${vinyl(p)}
    <div class="nc-body">
      <h3 class="nc-t"><button class="plc-open" type="button" aria-haspopup="dialog">${p.title}</button></h3>
      ${facts(plFacts(p))}
    </div>
    ${waveFilter(`ept-${p.id}`, 'nc-fx', 1)}
  </article>`;

/* The playlist, opened: cover and facts on the left, the songs on the right. */
const plModal = (p) => html`
  <dialog class="plm" aria-labelledby="plm-t">
    <div class="plm-bg" aria-hidden="true"><img src="${photo(p.photo, 900, 900)}" alt="" /></div>
    <button class="plm-x" type="button" aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="plm-in">
      <div class="plm-side">
        ${vinyl(p)}
        ${facts(plFacts(p), 'plm-tags')}
        <h2 id="plm-t" class="plm-t">${p.title}</h2>
        <p class="plm-o">${p.occasion}</p>
        ${playBtn(p, { cls: 'btn btn--w', text: 'Play playlist' })}
      </div>
      <div class="plm-list">${songs(p, true)}</div>
    </div>
  </dialog>`;

const playlists = (c) => html`
  <section class="ch-sec" aria-labelledby="pls-title">
    <div class="sec-head">
      <h2 id="pls-title" class="h3 ch-h rise" data-reveal>${words('Semua playlist', 80, 0)}</h2>
    </div>
    <div class="plcs">${playlistsOf(c.id).map(plCard)}</div>
  </section>`;

const panel = (c, tab) => (tab === 'playlists' ? playlists(c) : podcasts(c));

/* Opening a playlist card: a modal dialog, closed by its button, Esc or a
   click outside. The page underneath stays put while it's open. */
const openPlaylist = (root, c, id, opener) => {
  const p = playlistsOf(c.id).find((x) => x.id === id);
  if (!p) return null;
  const tmp = document.createElement('div');
  tmp.innerHTML = plModal(p).toString();
  const dlg = tmp.firstElementChild;
  root.append(dlg);
  document.documentElement.classList.add('has-modal');
  dlg.showModal();
  document.dispatchEvent(new CustomEvent('awave:sync'));
  let done = false;
  const close = () => {
    if (done) return;
    done = true;
    dlg.classList.add('is-closing');
    setTimeout(() => {
      dlg.close();
      dlg.remove();
      document.documentElement.classList.remove('has-modal');
      opener?.focus({ preventScroll: true });
    }, prefersReducedMotion() ? 0 : 240);
  };
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.plm-x')) close(); });
  return close;
};

const tabs = (c, tab) => html`
  <div class="ctabs-bar">
    <nav class="ctabs" aria-label="Isi channel" data-on="${tab}">
      <span class="ctabs-scale" aria-hidden="true"><span class="ctabs-ticks"></span></span>
      <span class="ctabs-needle" aria-hidden="true"></span>
      ${[['podcasts', 'Podcasts'], ['playlists', 'Playlists']].map(([k, l]) => html`
        <a class="ctab${tab === k ? ' is-on' : ''}" href="/${c.id}?tab=${k}" ${tab === k ? html`aria-current="page"` : ''}>${l}</a>`)}
    </nav>
  </div>`;

/* Billboard clip: runs only while the billboard is on screen. */
const mountBillboard = (root) => {
  const v = $('.chh-v', root);
  if (!v || prefersReducedMotion()) return () => {};
  const hero = $('.chh', root);
  let started = false;
  const io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting) {
      if (!started) { started = true; v.src = v.dataset.src; v.addEventListener('playing', () => hero.classList.add('has-clip'), { once: true }); }
      v.play().catch(() => {});
    } else v.pause();
  }, { threshold: 0.2 });
  io.observe(hero);
  // Like a streaming billboard: once the clip has run a while, the words step
  // back for it. Pointing at or tabbing into the words brings them back.
  const lead = $('.chh-ld', hero);
  let t = 0; let held = false;
  const title = $('.chh-t', hero);
  const settle = (on) => {
    // The stamp follows the shrinking title down, so no gap opens between them.
    if (on) hero.style.setProperty('--lift', `${Math.round(title.offsetHeight * 0.32)}px`);
    hero.classList.toggle('is-settled', on);
  };
  const wait = () => { clearTimeout(t); if (!held && !v.paused) t = setTimeout(() => settle(true), 4500); };
  const hold = () => { held = true; clearTimeout(t); settle(false); };
  const release = () => { held = false; wait(); };
  v.addEventListener('playing', wait);
  v.addEventListener('pause', () => { clearTimeout(t); settle(false); });
  lead.addEventListener('pointerenter', hold); lead.addEventListener('pointerleave', release);
  lead.addEventListener('focusin', hold); lead.addEventListener('focusout', release);
  // The clip rests while the episode itself plays in the video player.
  const stop = subscribe((s) => { if (s.playing && s.item?.kind === 'episode') v.pause(); });
  return () => { io.disconnect(); stop(); clearTimeout(t); v.pause(); v.removeAttribute('src'); };
};

/* Episode cards: hovering a card plays its clip in the picture, like a preview. */
const mountPreviews = (root) => {
  if (prefersReducedMotion() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const cleanups = $$('.ep', root).map((ep) => {
    const media = $('.nc-media', ep);
    let t = 0; let v = null;
    const on = () => {
      t = setTimeout(() => {
        v = document.createElement('video');
        Object.assign(v, { muted: true, loop: true, playsInline: true, src: ep.dataset.video, className: 'ep-v' });
        v.addEventListener('playing', () => v?.classList.add('is-on'), { once: true });
        media.append(v);
        v.play().catch(() => {});
      }, 350);
    };
    const off = () => { clearTimeout(t); v?.remove(); v = null; };
    ep.addEventListener('mouseenter', on);
    ep.addEventListener('mouseleave', off);
    return () => { off(); ep.removeEventListener('mouseenter', on); ep.removeEventListener('mouseleave', off); };
  });
  return () => cleanups.forEach((f) => f());
};

/* The needle stands over the tab you're on; the scale slides the other way
   under it, like tuning from one station to the next. */
const placeInk = (root) => {
  const nav = $('.ctabs', root);
  const on = nav && $('.ctab.is-on', nav);
  if (!on) return;
  nav.style.setProperty('--x', `${on.offsetLeft + on.offsetWidth / 2}px`);
};

/*
 * Hand-off from the billboard, as on the landing: the paper comes up over it
 * as a sheet, tilted at first and level by the time its edge is a third of
 * the way up, while the billboard sinks back. Wide screens only; on phones
 * the page just scrolls.
 */
const mountHandoff = (root) => {
  const paper = $('.paper--ch', root);
  const hero = $('.chh', root);
  const wide = matchMedia('(min-width: 861px)');
  if (!paper || !hero || prefersReducedMotion()) return () => {};
  let raf = 0;
  const step = () => {
    raf = 0;
    if (!wide.matches) { paper.style.removeProperty('--pin'); hero.style.removeProperty('--out'); return; }
    const vh = innerHeight;
    const top = paper.getBoundingClientRect().top;
    const c = Math.max(0, Math.min(1, (vh - top) / (vh * 0.67)));
    paper.style.setProperty('--pin', (c * c * (3 - 2 * c)).toFixed(3));
    const hb = hero.offsetHeight;
    const hdr = hero.getBoundingClientRect().top;
    hero.style.setProperty('--out', Math.max(0, Math.min(1, 1 - (top - hdr) / hb)).toFixed(3));
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  step();
  return () => { cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick); };
};

/*
 * A picture's outline that ripples, like the landing's follower in New on A
 * Wave (media.js), but gentler and with rounded corners: each side bows in by
 * c and carries a slow wave of amplitude a that drifts with time t.
 */
const SEG = 32;
const outline = (w, h, t, a, c, rad) => {
  const pts = [];
  const side = (x0, y0, x1, y1, nx, ny, k, ph) => {
    for (let i = 0; i <= SEG; i++) {
      const u = i / SEG;
      const off = Math.sin(Math.PI * u) * (c + a * Math.sin(u * Math.PI * 2 * k + ph));
      pts.push(`${(x0 + (x1 - x0) * u + nx * off).toFixed(1)} ${(y0 + (y1 - y0) * u + ny * off).toFixed(1)}`);
    }
  };
  const r = rad;
  let d = '';
  side(r, 0, w - r, 0, 0, 1, 2, t * 2.2); d += `M${pts.join('L')}Q${w} 0 ${w} ${r}`; pts.length = 0;
  side(w, r, w, h - r, -1, 0, 1.5, t * 1.9 + 1.3); d += `L${pts.join('L')}Q${w} ${h} ${w - r} ${h}`; pts.length = 0;
  side(w - r, h, r, h, 0, -1, 2, t * 2.1 + 2.6); d += `L${pts.join('L')}Q0 ${h} 0 ${h - r}`; pts.length = 0;
  side(0, h - r, 0, r, 1, 0, 1.5, t * 2.4 + 3.9); d += `L${pts.join('L')}Q0 0 ${r} 0Z`;
  return `path('${d}')`;
};

/*
 * Cards under the pointer, like New on A Wave on the landing: a wave runs
 * through the hot card's title, and an episode's picture ripples at its edges.
 * The faster the pointer moves, the stronger the wave; stop, and it settles.
 */
const mountCardWave = (root) => {
  const grid = $('.eps, .plcs', root);
  if (!grid || prefersReducedMotion() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const cards = $$('.ep, .plc', grid).map((el, i) => {
    const f = $('filter[id^="ept-"]', el);
    const media = el.classList.contains('ep') ? $('.nc-media', el) : null;
    return { el, i, t: $('.nc-t', el), disp: $('feDisplacementMap', f), turb: $('feTurbulence', f), fid: f.id, amp: 0, on: false, media, shape: 0 };
  });
  let hot = null; let px = 0; let py = 0; let lx = 0; let ly = 0; let speed = 0; let raf = 0;
  const frame = (now) => {
    raf = 0;
    const t = now / 1000;
    speed += (Math.min(80, Math.hypot(px - lx, py - ly)) - speed) * 0.12;
    lx += (px - lx) * 0.17; ly += (py - ly) * 0.17;
    let busy = false;
    cards.forEach((r) => {
      const want = r === hot ? 9 + Math.min(60, speed) * 0.2 : 0;
      r.amp += (want - r.amp) * (want > r.amp ? 0.22 : 0.07);
      // The picture's outline eases in on the hot card and back out after.
      if (r.media) {
        r.shape += ((r === hot ? 1 : 0) - r.shape) * 0.12;
        if (r.shape < 0.01 && r !== hot) { if (r.media.style.clipPath) r.media.style.clipPath = ''; r.shape = 0; } else {
          const w = r.media.offsetWidth; const h = r.media.offsetHeight;
          if (w && h) r.media.style.clipPath = outline(w, h, t, (0.6 + Math.min(r.amp, 25) * 0.05) * r.shape, Math.min(w, h) * 0.014 * r.shape, 10);
          busy = true;
        }
      }
      if (r.amp < 0.15 && !want) {
        if (r.on) { r.t.style.filter = ''; r.disp.setAttribute('scale', '0'); r.on = false; }
        return;
      }
      busy = true;
      if (!r.on) { r.t.style.filter = `url(#${r.fid})`; r.on = true; }
      r.disp.setAttribute('scale', r.amp.toFixed(1));
      r.turb.setAttribute('baseFrequency', `0.0018 ${(0.024 + Math.sin(t * 1.4 + r.i) * 0.007).toFixed(4)}`);
    });
    if (busy) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const setHot = (r) => {
    if (r === hot) return;
    if (!hot && r) { lx = px; ly = py; }
    hot = r;
    cards.forEach((x) => x.el.classList.toggle('is-hot', x === hot));
  };
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    const el = e.target.closest('.ep, .plc');
    setHot((el && cards.find((x) => x.el === el)) || null);
    kick();
  };
  const leave = () => { setHot(null); kick(); };
  grid.addEventListener('pointermove', move);
  grid.addEventListener('pointerleave', leave);
  return () => { cancelAnimationFrame(raf); grid.removeEventListener('pointermove', move); grid.removeEventListener('pointerleave', leave); };
};

export const render = (ctx) => {
  const c = channel(ctx.params.channel);
  if (!c) return notFound.render(ctx);
  const tab = ctx.query.get('tab') === 'playlists' ? 'playlists' : 'podcasts';
  return {
    title: c.name,
    html: html`
    <div class="chh-pin">${billboard(c)}</div>
    <div class="paper paper--ch">
      <div class="ch-sheet" aria-hidden="true"></div>
      ${tabs(c, tab)}
      <div class="panel" id="panel">${panel(c, tab)}</div>
    </div>`,
    mount(root) {
      let stops = [];
      const wire = () => {
        stops.forEach((f) => f());
        stops = [initReveal(root), mountMediaCards(root), mountPreviews(root), mountCardWave(root)];
      };
      wire();
      const stopBill = mountBillboard(root);
      const stopHand = mountHandoff(root);
      placeInk(root);
      requestAnimationFrame(() => $('.ctabs', root)?.classList.add('is-ready'));
      const onResize = () => placeInk(root);
      addEventListener('resize', onResize);
      document.fonts?.ready.then(() => placeInk(root));
      // A song row plays its song wherever it is clicked.
      const onRow = (e) => {
        const r = e.target.closest('.tl-r');
        if (r && !e.target.closest('a, button')) $('.pb', r)?.click();
      };
      root.addEventListener('click', onRow);
      // A playlist card opens its playlist; its play button still just plays.
      // Capture phase, so the cover's own click (play) never fires.
      let closeModal = null;
      const onCard = (e) => {
        const card = e.target.closest('.plc');
        if (!card || (e.target.closest('a, button') && !e.target.closest('.plc-open'))) return;
        e.stopPropagation();
        closeModal = openPlaylist(root, c, card.dataset.pl, $('.plc-open', card));
      };
      root.addEventListener('click', onCard, true);
      return {
        cleanup: () => { stops.forEach((f) => f()); stopBill(); stopHand(); removeEventListener('resize', onResize); root.removeEventListener('click', onRow); root.removeEventListener('click', onCard, true); closeModal?.(); },
        update(next) {
          const t = next.query.get('tab') === 'playlists' ? 'playlists' : 'podcasts';
          // Move the red block first, then swap the panel.
          const nav = $('.ctabs', root);
          nav.dataset.on = t;
          $$('.ctab', nav).forEach((a) => {
            const on = a.getAttribute('href').endsWith(`tab=${t}`);
            a.classList.toggle('is-on', on);
            if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
          });
          placeInk(root);
          $('#panel', root).innerHTML = panel(c, t).toString();
          wire();
          document.dispatchEvent(new CustomEvent('awave:sync'));
          // Switching from far down the page: bring the new panel's start up
          // to just under the (sticky) tab bar.
          const bar = $('.ctabs-bar', root).getBoundingClientRect();
          const top = $('#panel', root).getBoundingClientRect().top;
          if (top < bar.bottom) window.scrollTo({ top: window.scrollY + top - bar.bottom, behavior: 'instant' });
          $('.ctab.is-on', root)?.focus({ preventScroll: true });
        },
      };
    },
  };
};
