import { PHONE, html, $, $$, prefersReducedMotion, lite, announce, scrollDriven } from '../lib/dom.js';
import { CHANNELS, featuredEpisode } from '../data/awave.js';
import { mark } from './brand.js';
import { playBtn, heroMeta } from './ui.js';

/**
 * Landing banner: the latest episode of each channel.
 * The photo ripples out and back in through an SVG displacement filter,
 * and the top edge of the tuner bar is a live signal line (canvas):
 * calm when locked, noisy while switching, louder when Play is hovered.
 * A carousel that scans like a radio: the needle runs along the dial at an
 * even speed and the banner switches each time it reaches a channel (the red
 * glow on the signal line rides with it). Past the last channel it runs off
 * the right edge and comes back in from the left. Picking a channel tunes
 * straight to it and the scan carries on from there.
 */

const LO = 86;
const HI = 106.5;
const DUR = 8000;
const SEEDS = [4, 9, 13];
const pos = (f) => ((f - LO) / (HI - LO)) * 100;
export const RULER_LO = 78;
export const RULER_HI = 116;
export const RULER_PX = 40; // px per MHz on the sheet's scale
const WM = 32; // the wave's rest line, from the top of the canvas (= the bar's top)
/* The scan runs round a loop: the dial plus a stretch off screen, sized so
   the way back to the first channel is as long as the other legs. At an even
   speed every channel then stays on air for about DUR. */
const STA = CHANNELS.map((c) => c.freq - LO);
const LEGS = STA.slice(1).map((s, k) => s - STA[k]);
const GAP = Math.max(0, LEGS.reduce((a, b) => a + b, 0) / LEGS.length - (HI - LO - STA[STA.length - 1] + STA[0]));
const LOOP = HI - LO + GAP;
const SPEED = LOOP / (CHANNELS.length * DUR); // MHz per ms
const FADE = 0.8; // MHz past the dial's ends over which the needle fades

// Each word sits in its own mask and rises in after the one before it.
const words = (s, step, base) => s.split(' ').map((w, k) => html`${k ? ' ' : ''}<span class="w"><i style="--d:${base + k * step}">${w}</i></span>`);

const block = (c) => {
  const e = featuredEpisode(c.id);
  return html`
  <div class="bn-in">
    <div class="bn-fade" style="--d:380">${heroMeta(c, e.duration, e.guest)}</div>
    <h2 class="bn-t">${words(e.head || e.title, 60, 500)}</h2>
    <p class="bn-d bn-fade" style="--d:730">${e.desc}</p>
    <div class="bn-row bn-fade" style="--d:810">
      ${playBtn(e, { cls: 'btn', text: 'Play episode' })}
      <a class="btn btn--line" href="/${c.id}">Masuk channel</a>
    </div>
  </div>`;
};

const scale = () => {
  const ticks = [];
  const nums = [];
  for (let f = LO; f <= HI; f += 0.5) {
    const major = f % 2 === 0;
    ticks.push(html`<i class="${major ? 'm' : ''}" style="left:${pos(f)}%"></i>`);
    if (major && f >= 88 && f <= 106) nums.push(html`<span style="left:${pos(f)}%">${f}</span>`);
  }
  return html`<div class="bn-ticks" aria-hidden="true">${ticks}</div><div class="bn-nums" aria-hidden="true">${nums}</div>`;
};

const ripple = (id, seed) => html`<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0016 0.026" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>`;

// The banner is pinned while the next section slides over it (see .bn-pin).
export const banner = () => html`
  <div class="bn-pin">
  <section class="bn" aria-labelledby="hero-title">
    <svg class="bn-fx" width="0" height="0" aria-hidden="true" focusable="false"><defs>
      ${SEEDS.map((seed, k) => ripple(`bn-rp${k}`, seed))}
      ${ripple('bn-exit', 21)}
    </defs></svg>
    <h1 id="hero-title" class="visually-hidden">Welcome to A Wave</h1>
    <div class="bn-bg" aria-hidden="true">
      ${CHANNELS.map((c, i) => html`<picture><source media="${PHONE}" srcset="${c.banner.phone}" /><img class="${i ? '' : 'on'}" src="${c.banner.src}" style="--pos:${c.banner.pos};--pos-m:${c.banner.posM}" alt="" ${i ? html`decoding="async"` : html`fetchpriority="high"`} /></picture>`)}
    </div>
    <div class="bn-grain" aria-hidden="true"></div>
    <span class="bn-shade" aria-hidden="true"></span>
    <div class="bn-area" aria-hidden="true"></div>
    <div class="bn-ld">${block(CHANNELS[0])}</div>
    <div class="bn-sel" role="group" aria-label="Episode terbaru tiap channel">
      <canvas class="bn-wave" aria-hidden="true"></canvas>
      <div class="bn-scale">
        ${scale()}
        <span class="bn-needle" aria-hidden="true" style="left:${pos(CHANNELS[0].freq)}%"></span>
        ${CHANNELS.map((c, i) => {
          const e = featuredEpisode(c.id);
          return html`<button type="button" class="bn-chip" data-i="${i}" aria-pressed="${String(i === 0)}" aria-label="${c.name}: ${e.title}" style="left:${pos(c.freq)}%">
            <span class="th" aria-hidden="true"><img src="${c.banner.chip}" alt="" width="32" height="32" decoding="async" /><svg viewBox="0 0 40 40"><circle class="bgc" cx="20" cy="20" r="18"/><circle class="pc" cx="20" cy="20" r="18"/></svg></span>
            <b>${mark(c, 'white', 'mk', '')}</b>
          </button>`;
        })}
      </div>
    </div>
  </section>
  </div>`;

// A small grain tile, drawn once per mount. Grey noise for the desktop's
// overlay layer; on touch screens, where a blend mode makes the GPU copy
// what's under it on every frame the banner moves, specks of white and
// black that lighten and darken about as much without one.
const grainTile = (size = 180, specks = false) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d');
  const d = x.createImageData(size, size);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    if (specks) {
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v > 127 ? 255 : 0;
      d.data[i + 3] = (Math.abs(v - 127.5) / 127.5) * 9;
    } else {
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
  }
  x.putImageData(d, 0, 0);
  return c.toDataURL();
};

export const mountBanner = (root) => {
  const hero = $('.bn', root);
  if (!hero) return () => {};
  const reduced = prefersReducedMotion();
  const light = lite();
  const mobile = window.matchMedia('(max-width: 860px)');
  const ld = $('.bn-ld', hero);
  const sel = $('.bn-sel', hero);
  const bg = $('.bn-bg', hero);
  const area = $('.bn-area', hero);
  const scaleEl = $('.bn-scale', hero);
  const needle = $('.bn-needle', hero);
  const cv = $('.bn-wave', hero);
  const imgs = $$('img', bg);
  const chips = $$('.bn-chip', hero);
  const disp = SEEDS.map((_, k) => $(`#bn-rp${k} feDisplacementMap`, hero));
  const turb = SEEDS.map((_, k) => $(`#bn-rp${k} feTurbulence`, hero));
  const timers = new Set();
  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };

  if (light) hero.style.setProperty('--grain', `url(${grainTile(180, true)})`);
  else $('.bn-grain', hero).style.backgroundImage = `url(${grainTile()})`;

  // One clock for every animation.
  const tasks = new Set();
  const tween = (dur, fn, ease = (t) => t) => new Promise((done) => {
    const start = performance.now();
    const task = { fn: (now) => { const p = Math.min(1, (now - start) / dur); fn(ease(p)); if (p >= 1) { tasks.delete(task); done(); } } };
    tasks.add(task);
  });
  const outCubic = (t) => 1 - (1 - t) ** 3;

  // Signal line along the top edge of the tuner bar.
  const ctx = cv.getContext('2d');
  let W = 0;
  let WH = 0;
  // Each chip's centre on the canvas, in the canvas's own pixels (the banner
  // may be mid-shrink when measured: k undoes its scale). Phones read these
  // every frame, so they're taken on resize, not per frame.
  let mids = [];
  const fit = () => {
    // A hairline doesn't need more than 2x; 3x phones would triple the fill.
    const r = Math.min(window.devicePixelRatio || 1, light ? 2 : 3);
    W = cv.clientWidth;
    WH = cv.clientHeight;
    cv.width = W * r;
    cv.height = WH * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    const cr = cv.getBoundingClientRect();
    const k = W / (cr.width || 1);
    mids = chips.map((ch) => { const b = ch.getBoundingClientRect(); return (b.left + b.width / 2 - cr.left) * k; });
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(cv);
  chips.forEach((ch) => ro.observe(ch));

  let ci = 0;
  let freq = CHANNELS[0].freq;
  let phase = 0;
  let noiseAmp = 0;
  let playHover = 0;

  /* The signal line. Calm across the bar, it swells into a clear wave around
     the focus: the needle, or the chip under the pointer (the wave travels
     there, as if previewing that station). Each station has its own pitch.
     While switching, a fine hiss rides on it. Computed once per frame, so
     the white line and its red glow are the same curve. */
  let hoverChip = -1;
  let fx = -1; // focus x on the canvas
  let fa = 0; // 0 at the needle, 1 on a hovered chip
  let kk = 0.03; // pitch
  let ys = new Float32Array(0);
  const drawWave = (dt) => {
    if (!cv || !W) return;
    const s = dt / 16.7;
    phase += dt * (0.0021 + playHover * 0.004);
    noiseAmp *= 0.996 ** dt;
    const hov = hoverChip >= 0 && !mobile.matches;
    const at = hov ? hoverChip : ci;
    kk += (0.026 + (((hov ? CHANNELS[at].freq : freq) - LO) / (HI - LO)) * 0.03 - kk) * (1 - 0.94 ** s);
    const mid = (el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; };
    let tx;
    if (mobile.matches && !hov) {
      // Phones have no needle: the glow travels from chip to chip, and from
      // the last one off the right edge and back in from the left.
      const a = mids[ci];
      const b = mids[(ci + 1) % chips.length];
      tx = (a + (b > a ? b - a : W - a + b) * scan) % W;
    } else tx = (hov ? mid(chips[at]) : mid(needle)) - cv.getBoundingClientRect().left;
    fx = fx < 0 || Math.abs(tx - fx) > W / 2 ? tx : fx + (tx - fx) * (1 - 0.86 ** s);
    fa += ((hov ? 1 : 0) - fa) * (1 - 0.9 ** s);

    const n = Math.ceil(W / 2) + 1;
    if (ys.length !== n) ys = new Float32Array(n);
    const sig = 160 + fa * 50;
    const lift = 4.5 + fa * 6 + playHover * 7;
    for (let i = 0; i < n; i++) {
      const x = i * 2;
      const g = Math.exp(-((x - fx) ** 2) / (2 * sig * sig));
      const carrier = Math.sin(x * kk - phase * 2.2) * 0.75 + Math.sin(x * kk * 2.03 + phase * 1.3) * 0.25;
      const hiss = noiseAmp ? (Math.sin(x * 0.37 + phase * 9) * 0.6 + Math.sin(x * 0.71 - phase * 13) * 0.4) * noiseAmp * (0.3 + g * 0.5) : 0;
      ys[i] = WM + carrier * (1.3 + g * lift) + hiss;
    }

    ctx.clearRect(0, 0, W, WH);
    const line = () => {
      ctx.moveTo(0, ys[0]);
      for (let i = 1; i < n - 1; i++) ctx.quadraticCurveTo(i * 2, ys[i], i * 2 + 1, (ys[i] + ys[i + 1]) / 2);
      ctx.lineTo((n - 1) * 2, ys[n - 1]);
    };
    // The bar: everything under the wave.
    ctx.beginPath();
    line();
    ctx.lineTo(W, WH);
    ctx.lineTo(0, WH);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, WM - 16, 0, WH);
    fill.addColorStop(0, 'rgba(14,13,12,.66)');
    fill.addColorStop(1, 'rgba(14,13,12,.92)');
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.beginPath();
    line();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = 'rgba(255,255,255,.3)';
    ctx.stroke();
    const span = 210 + fa * 60;
    const g = ctx.createLinearGradient(fx - span, 0, fx + span, 0);
    g.addColorStop(0, 'rgba(237,28,36,0)');
    g.addColorStop(0.5, 'rgba(255,66,66,1)');
    g.addColorStop(1, 'rgba(237,28,36,0)');
    ctx.strokeStyle = g;
    if (light) {
      // A canvas shadow is blurred on the CPU every frame; on phones the glow
      // is a wider, faint stroke under the line instead.
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.stroke();
      return;
    }
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(237,28,36,.85)';
    ctx.shadowBlur = 8 + fa * 6;
    ctx.stroke();
    ctx.shadowBlur = 0;
  };

  // Each photo's own style holds its focal points (--pos, --pos-m): the
  // transitions put that back, never a blank, when they clear their work.
  const base = imgs.map((im) => im.getAttribute('style') || '');
  const restyle = (im, extra = '') => { im.style.cssText = `${base[imgs.indexOf(im)]};${extra}`; };

  // The old photo ripples out like a lost signal; the new one ripples in and settles.
  const swapImg = (from, to) => {
    const a = imgs[from];
    const b = imgs[to];
    if (reduced) { a.classList.remove('on'); b.classList.add('on'); return; }
    if (light) { fadeImg(a, b, from); return; }
    a.style.zIndex = 1;
    b.style.zIndex = 2;
    b.style.opacity = 0;
    b.classList.add('on');
    b.style.filter = `url(#bn-rp${to})`;
    tween(700, (p) => {
      disp[from].setAttribute('scale', p * 110);
      turb[from].setAttribute('baseFrequency', `0.0016 ${0.026 - p * 0.012}`);
      a.style.filter = `url(#bn-rp${from}) brightness(${1 - p * 0.55})`;
      a.style.transform = `scale(${1.03 + p * 0.05})`;
    }, (t) => t * t).then(() => {
      if (ci !== from) a.classList.remove('on');
      restyle(a);
      disp[from].setAttribute('scale', 0);
    });
    later(() => tween(1300, (p) => {
      disp[to].setAttribute('scale', (1 - p) * 150);
      turb[to].setAttribute('baseFrequency', `0.0016 ${0.012 + p * 0.016}`);
      b.style.opacity = Math.min(1, p * 2.2);
      b.style.transform = `scale(${1.1 - p * 0.07})`;
    }, outCubic).then(() => {
      restyle(b);
      disp[to].setAttribute('scale', 0);
    }), 160);
  };

  // The light version: the old photo dims and drifts, the new one fades in
  // and settles. Opacity and transform only, run by the compositor (Web
  // Animations), so they keep their pace while the page scrolls or the
  // main thread is busy. EASE_IN is the tweens' t*t, EASE_OUT their outCubic.
  const EASE_IN = 'cubic-bezier(.11, 0, .5, 0)';
  const EASE_OUT = 'cubic-bezier(.33, 1, .68, 1)';
  const settle = (anims, then) => {
    Promise.all(anims.map((x) => x.finished)).then(() => { then(); anims.forEach((x) => x.cancel()); }, () => {});
  };
  const fadeOut = (a, from) => {
    a.style.zIndex = 1;
    const o = { duration: 700, easing: EASE_IN, fill: 'forwards' };
    settle([
      a.animate({ opacity: [1, 0.45] }, o),
      a.animate({ transform: ['scale(1.03)', 'scale(1.08)'] }, o),
    ], () => { if (ci !== from) a.classList.remove('on'); restyle(a); });
  };
  // Opacity reaches 1 when the eased progress is 1/1.8, at about 24% of the time.
  const fadeIn = (b, dur) => settle([
    b.animate([{ opacity: 0, easing: EASE_OUT }, { opacity: 1, offset: 0.24 }, { opacity: 1 }], { duration: dur, fill: 'forwards' }),
    b.animate({ transform: ['scale(1.1)', 'scale(1.03)'] }, { duration: dur, easing: EASE_OUT, fill: 'forwards' }),
  ], () => restyle(b));
  const fadeImg = (a, b, from) => {
    restyle(b, 'z-index:2;opacity:0');
    b.classList.add('on');
    fadeOut(a, from);
    later(() => fadeIn(b, 1100), 160);
  };

  const setText = (c) => {
    const old = ld.firstElementChild;
    if (reduced) ld.innerHTML = block(c).toString();
    else {
      old.className = 'bn-out';
      ld.insertAdjacentHTML('beforeend', block(c).toString());
      later(() => old.remove(), 700);
    }
    document.dispatchEvent(new CustomEvent('awave:sync'));
  };

  const needleAt = (f, ease) => {
    needle.classList.toggle('ease', !!ease);
    needle.style.left = `${pos(f)}%`;
  };

  let auto = !reduced;
  let scan = 0; // how far the needle is on its way to the next station, 0..1
  let u = STA[0]; // where the needle is on the scan loop (MHz from LO)
  let drag = null; // dragging the photo to tune (see below) pauses the countdown
  let hold = false;
  let visible = true;

  // Put the needle at loop position u: on the dial, or fading off one end.
  const place = () => {
    const f = LO + (u <= HI - LO + GAP / 2 ? u : u - LOOP);
    const off = f > HI ? f - HI : f < LO ? LO - f : 0;
    needle.style.opacity = off ? Math.max(0, 1 - off / FADE).toFixed(3) : '';
    needle.style.left = `${pos(Math.max(LO - FADE, Math.min(HI + FADE, f)))}%`;
    freq = Math.max(LO, Math.min(HI, f));
  };

  const go = (i, { ease = true, user = false } = {}) => {
    i = (i + CHANNELS.length) % CHANNELS.length;
    if (i === ci) return;
    const from = ci;
    ci = i;
    noiseAmp = 14;
    swapImg(from, i);
    chips.forEach((s, k) => { s.setAttribute('aria-pressed', String(k === i)); s.style.setProperty('--p', 0); });
    scan = 0;
    if (ease) {
      // Picked: the needle is on that channel at once (no glide, which the
      // running scan would keep re-aiming); the scan carries on from there.
      u = STA[i];
      freq = CHANNELS[i].freq;
      needle.style.opacity = '';
      needleAt(freq, false);
    }
    setText(CHANNELS[i]);
    if (user) announce(`${CHANNELS[i].name}: ${featuredEpisode(CHANNELS[i].id).title}`);
  };

  const stopAuto = () => {
    if (!auto) return;
    auto = false;
    chips.forEach((s) => s.style.setProperty('--p', 0));
    // The scan stops: the needle settles back on the channel on air.
    scan = 0;
    u = STA[ci];
    freq = CHANNELS[ci].freq;
    needle.style.opacity = '';
    needleAt(freq, true);
  };

  // Entrance: the first photo ripples in while the signal line wakes up.
  if (!reduced && light) {
    const im = imgs[0];
    restyle(im, 'opacity:0');
    noiseAmp = 10;
    fadeIn(im, 1300);
  } else if (!reduced) {
    const im = imgs[0];
    im.style.opacity = 0;
    im.style.filter = 'url(#bn-rp0)';
    noiseAmp = 10;
    tween(1500, (p) => { disp[0].setAttribute('scale', (1 - p) * 200); im.style.opacity = Math.min(1, p * 2); }, outCubic)
      .then(() => { restyle(im); disp[0].setAttribute('scale', 0); });
  }

  /* Hand-off to the next section. The banner stays pinned while the
     channels section slides over it at an angle and levels out. Its top
     edge is a frequency scale that tunes in to the channel the visitor was
     on. Underneath, the banner loses its signal: the photo ripples, dims and
     the text lifts away. The first channel card arrives later. */
  const next = hero.parentElement.nextElementSibling;
  const exitDisp = $('#bn-exit feDisplacementMap', hero);
  // Scroll values go only on the elements that use them, so the cards
  // below are not restyled on every frame.
  const sheet = next && $('.chs-sheet', next);
  const head = next && $('.chs-head', next);
  const card = next && $('.cd', next);
  const rulerIn = next && $('.chs-ruler-in', next);
  const rulerNeedle = next && $('.chs-needle', next);
  let out = -1;
  let cin = -1;
  // Touch screens: the sheet, the banner's sink and the first card run as
  // scroll-driven animations (home.css); only the ruler and photo are ours.
  const css = scrollDriven();

  const handOff = () => {
    if (!next) return;
    // Every read first, then the writes, so a frame never forces a second layout.
    const h = hero.getBoundingClientRect();
    const n = next.getBoundingClientRect();
    const stick = parseFloat(getComputedStyle(hero).top);
    const chip = rulerIn && !reduced ? chips[ci].getBoundingClientRect() : null;
    if (!reduced && card && !css) {
      // Measured from where the sheet starts, so the card keeps trailing
      // after the banner is released.
      const travel = (h.height + stick - n.top) / h.height;
      // Starts once the sheet is a third of the way up and lands exactly
      // when the sheet has covered the banner and the heading sits on top.
      const c = Math.max(0, Math.min(1, (travel - 0.35) / 0.65));
      const e = c * c * (3 - 2 * c);
      if (Math.abs(e - cin) > 0.001) { cin = e; card.style.setProperty('--cin', e.toFixed(3)); }
    }
    const o = Math.max(0, Math.min(1, (h.bottom - n.top) / h.height));
    if (Math.abs(o - out) < 0.001) return;
    out = o;
    if (!css) hero.style.setProperty('--out', o.toFixed(3));
    if (reduced) return;
    if (!css) {
      sheet?.style.setProperty('--out', o.toFixed(3));
      head?.style.setProperty('--out', o.toFixed(3));
    }
    if (rulerIn) {
      // The scale slides under a needle parked above the channel's chip and
      // comes to rest on that channel's frequency.
      const nx = chip.left + chip.width / 2;
      rulerNeedle.style.transform = `translateX(${nx.toFixed(1)}px)`;
      rulerIn.style.transform = `translateX(${(nx - (CHANNELS[ci].freq - RULER_LO) * RULER_PX + (1 - o) * 520).toFixed(1)}px)`;
    }
    // The full-screen ripple is desktop only; on phones the dimming carries it.
    if (light) return;
    bg.style.filter = o > 0.01 ? 'url(#bn-exit)' : '';
    exitDisp.setAttribute('scale', (o * 140).toFixed(1));
  };

  let raf = 0;
  let last = performance.now();
  // The hand-off reads the layout, so it runs only on frames after the page
  // scrolled or resized, not on every frame the wave is drawn.
  let moved = true;
  const onMove = () => { moved = true; };
  addEventListener('scroll', onMove, { passive: true });
  addEventListener('resize', onMove);
  // Touch screens draw the slow signal line at 30 frames a second, which
  // leaves the other half to the scroll.
  const WAVE_MS = light ? 30 : 0;
  let waveDt = 0;
  const loop = (now) => {
    // A frame's timestamp can be a little before the time mount ran: never negative.
    const dt = Math.max(0, Math.min(64, now - last));
    last = now;
    if (moved) { moved = false; handOff(); }
    tasks.forEach((t) => t.fn(now));
    if (visible && out < 1) {
      if (auto && !hold && !drag && out <= 0) {
        // Even speed round the loop; the leg to the next channel sets the
        // progress, and reaching that channel puts it on air.
        u = (u + SPEED * dt) % LOOP;
        const nx = (ci + 1) % CHANNELS.length;
        const leg = (STA[nx] - STA[ci] + LOOP) % LOOP;
        const done = (u - STA[ci] + LOOP) % LOOP;
        if (done >= leg && done < leg + 1) go(nx, { ease: false });
        else {
          scan = done / leg;
          chips[ci].style.setProperty('--p', scan.toFixed(4));
        }
        place();
      }
      waveDt += dt;
      if (waveDt >= WAVE_MS) { drawWave(Math.min(64, waveDt)); waveDt = 0; }
    }
    // Off screen with nothing in flight: rest until the banner is back.
    raf = visible || tasks.size ? requestAnimationFrame(loop) : 0;
  };
  raf = requestAnimationFrame(loop);

  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  });
  io.observe(hero);

  chips.forEach((s, k) => {
    s.addEventListener('click', () => go(Number(s.dataset.i), { user: true }));
    s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hoverChip = k; });
    s.addEventListener('pointerleave', () => { if (hoverChip === k) hoverChip = -1; });
    s.addEventListener('focus', () => { if (s.matches(':focus-visible')) hoverChip = k; });
    s.addEventListener('blur', () => { if (hoverChip === k) hoverChip = -1; });
  });
  sel.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    go(ci + (e.key === 'ArrowRight' ? 1 : -1), { user: true });
    chips[ci].focus();
  });

  // Keyboard focus inside the banner pauses the countdown (a mouse doesn't);
  // pressing Play or a link ends it.
  hero.addEventListener('pointerleave', () => {
    bg.style.setProperty('--px', '0px');
    bg.style.setProperty('--py', '0px');
  });
  hero.addEventListener('focusin', (e) => { hold = e.target.matches(':focus-visible'); });
  hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) hold = false; });
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    if (reduced || e.pointerType !== 'mouse') return;
    bg.style.setProperty('--px', `${((e.clientX - r.left) / r.width - 0.5) * -16}px`);
    bg.style.setProperty('--py', `${((e.clientY - r.top) / r.height - 0.5) * -10}px`);
  });
  // On press, not click: the player takes Play's click for itself (capture
  // phase) before it would reach the banner.
  ld.addEventListener('pointerdown', (e) => { if (e.target.closest('a, button')) stopAuto(); });
  ld.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('a, button')) stopAuto(); });
  ld.addEventListener('pointerover', (e) => {
    const b = e.target.closest('[data-play]');
    if (b && !b.contains(e.relatedTarget)) tween(400, (x) => { playHover = Math.max(playHover, x); });
  });
  ld.addEventListener('pointerout', (e) => {
    const b = e.target.closest('[data-play]');
    if (b && !b.contains(e.relatedTarget)) { const s = playHover; tween(500, (x) => { playHover = s * (1 - x); }); }
  });

  // Drag the photo to tune (desktop); swipe it to switch (touch).
  const nearest = (f) => CHANNELS.reduce((b, c, k) => (Math.abs(c.freq - f) < Math.abs(CHANNELS[b].freq - f) ? k : b), 0);
  area.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    drag = { x: e.clientX, f: freq, moved: false };
    area.setPointerCapture(e.pointerId);
    area.classList.add('is-drag');
  });
  area.addEventListener('pointermove', (e) => {
    if (!drag || mobile.matches) return;
    if (!drag.moved && Math.abs(e.clientX - drag.x) < 4) return;
    drag.moved = true;
    const w = scaleEl.getBoundingClientRect().width;
    freq = Math.max(LO + 0.4, Math.min(HI - 0.4, drag.f + ((e.clientX - drag.x) / w) * (HI - LO)));
    needleAt(freq);
    const n = nearest(freq);
    const d = Math.abs(CHANNELS[n].freq - freq);
    noiseAmp = Math.max(noiseAmp, d < 0.3 ? 0 : Math.min(12, d * 3));
    if (d < 0.3 && n !== ci) go(n, { ease: false, user: true });
  });
  const end = (e) => {
    if (!drag) return;
    area.classList.remove('is-drag');
    const { x, moved } = drag;
    drag = null;
    if (mobile.matches) {
      const dx = e.type === 'pointerup' ? e.clientX - x : 0;
      if (Math.abs(dx) > 40) go(ci + (dx < 0 ? 1 : -1), { user: true });
      return;
    }
    if (!moved) return;
    const n = nearest(freq);
    if (n !== ci) go(n, { user: true });
    else { u = STA[n]; freq = CHANNELS[n].freq; needle.style.opacity = ''; needleAt(freq, true); }
  };
  area.addEventListener('pointerup', end);
  area.addEventListener('pointercancel', end);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onMove);
    removeEventListener('resize', onMove);
    ro.disconnect();
    io.disconnect();
    timers.forEach(clearTimeout);
    tasks.clear();
  };
};
