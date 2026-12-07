import { html, prefersReducedMotion } from '../lib/dom.js';
import { img } from '../lib/image.js';
import { emblem, icon, star } from '../components/graphics.js';
import { saveButton, gildTitle } from '../components/ui.js';
import { frame } from '../components/frame.js';
import { mountDeck } from '../components/deck.js';
import { mountRise } from '../components/rise.js';
import { longDate } from '../lib/format.js';
import { COLLECTIONS, levelById } from '../data/standards.js';
import { getCoverSlides, getStories, getPillars, countByOccasion, searchRestaurants } from '../services/api.js';

/* Pillars as campaign posters. Each one is composed differently on purpose
   (headline top-right, bottom-right, top-centre) so the three never read as
   a template; each card's vignette follows its headline.
   Headlines are short and spoken, like a line on a menu board. */
const POSTERS = {
  keluarga: { image: 'pilarKeluarga', head: html`Satu meja, <em class="poster-em">semua kebagian</em>`, layout: 'tr', position: '50% 40%' },
  berdua: { image: 'pilarBerdua', head: html`Meja <em class="poster-em">untuk dua</em>, tanpa buru-buru`, layout: 'br', position: '50% 40%' },
  sendiri: { image: 'pilarSendiri', head: html`Datang <em class="poster-em">sendiri</em>, tetap dijamu`, layout: 'tc', position: '50% 40%' },
};

/* ---- Cover carousel -------------------------------------------------------
   Full-bleed photograph on the shared rail grid:
     rail          | content                       | right
     01 / 04       | Sate Arang / Pak Rebo (title) | ★★★ Layak Dikejar
     ⌖ location    | description + Baca ulasan     | ‹ ›
   Advances on its own every 6 seconds; pauses only while the pointer is on
   the arrows, a keyboard user is inside, or the tab is hidden. */
const INTERVAL = 6000;
const pad = (n) => String(n).padStart(2, '0');

/* Title: every word sits in its own mask so the words can rise in (and out)
   one after another. --i is the word's order across both lines. */
const coverTitle = (lines) => {
  let n = 0;
  const line = (text, first) => text.split(' ').map((w, k) => {
    const em = first && k === 0;
    return html`${k ? ' ' : ''}<span class="cw"><span class="cwi${em ? ' cover-em' : ''}" style="--i:${n++}">${w}</span></span>`;
  });
  return html`${line(lines[0], true)}${lines[1] ? html`<br />${line(lines[1], false)}` : ''}`;
};

/* ---- Banner transitions ---------------------------------------------------
   Three studies, chosen with ?fx= in the URL (default: bilah).
     bilah  Nine bamboo slats rise one after another, the way a bakul is
            woven strand by strand (and one slat per criterion).
     tirai  A heavy curtain draws across; both photographs move at different
            speeds, so the cut has depth.
     fokus  The next photograph surfaces out of soft focus, like a memory.
   Each effect returns Web Animations for the outgoing (a) and incoming (b)
   slide, so the browser runs them off the main thread where it can.
   The outgoing slide dims through opacity: the page behind it is ink. */
const SOFT = 'cubic-bezier(0.45, 0, 0.55, 1)';  // sine in-out: no snap at either end
const SILK = 'cubic-bezier(0.65, 0, 0.35, 1)';  // cubic in-out
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10); // smootherstep: eases in and out with no jerk
const EFFECTS = {
  bilah: {
    dur: 2100,
    build(dir) {
      const N = 9;
      const s = 0.035; // stagger between slats, as a share of the duration
      const d = 1 - s * (N - 1);
      const STEPS = 60;
      const frames = [];
      for (let f = 0; f <= STEPS; f += 1) {
        const t = f / STEPS;
        const pts = ['0% 100%'];
        for (let k = 0; k < N; k += 1) {
          const order = dir > 0 ? k : N - 1 - k;
          const y = ((1 - smoother(clamp01((t - order * s) / d))) * 100).toFixed(2);
          pts.push(`${((k / N) * 100).toFixed(2)}% ${y}%`, `${(((k + 1) / N) * 100).toFixed(2)}% ${y}%`);
        }
        pts.push('100% 100%');
        frames.push({ clipPath: `polygon(${pts.join(',')})`, offset: t });
      }
      return {
        b: [frames, { easing: 'linear' }],
        a: [[{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.05)', opacity: 0.5 }], { easing: SOFT }],
      };
    },
  },
  tirai: {
    dur: 1900,
    build(dir) {
      // b travels 15% while its clip opens 85%: the edge sweeps the full width.
      const from = dir > 0 ? 'inset(0 0 0 85%)' : 'inset(0 85% 0 0)';
      return {
        b: [[{ clipPath: from, transform: `translate3d(${dir * 15}%, 0, 0)` }, { clipPath: 'inset(0 0 0 0)', transform: 'translate3d(0, 0, 0)' }], { easing: SILK }],
        a: [[{ transform: 'translate3d(0, 0, 0)', opacity: 1 }, { transform: `translate3d(${-dir * 8}%, 0, 0)`, opacity: 0.55 }], { easing: SILK }],
      };
    },
  },
  fokus: {
    dur: 2200,
    build() {
      return {
        b: [[{ opacity: 0, filter: 'blur(14px)', transform: 'scale(1.06)' }, { opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }], { easing: SOFT }],
        a: [[{ filter: 'blur(0px)', transform: 'scale(1)' }, { filter: 'blur(6px)', transform: 'scale(1.03)' }], { easing: SOFT }],
      };
    },
  },
};
const pickEffect = () => {
  const q = new URLSearchParams(location.search).get('fx');
  return EFFECTS[q] ? q : 'bilah';
};

const cover = (slides) => html`
  <section class="cover" data-cover data-fx="${pickEffect()}" aria-roledescription="carousel" aria-label="Pilihan editor dan tempat dalam seleksi" style="--interval:${INTERVAL}ms">
    <h1 class="visually-hidden">Bakul 9, panduan kuliner Indonesia</h1>
    <div class="cover-media">
      ${slides.map((s, i) => html`
        <div class="cover-slide media graded ${i === 0 ? 'is-active' : ''}" data-vt="${s.restaurant.slug}" style="--pos:${s.position}; --pos-m:${s.mobilePosition || s.position}; --vig:${s.vignette ?? 0.4}" ${i ? html`aria-hidden="true"` : ''}>
          ${img(s.image, { alt: s.alt, sizes: '100vw', eager: i === 0 })}
        </div>`)}
    </div>
    <div class="cover-shade" aria-hidden="true"></div>
    <div class="cover-body wrap">
      <!-- Pager: small chevrons either side of the counter, beside the title -->
      <div class="cover-count cover-nav">
        <button type="button" class="cover-arrow" data-cover-prev aria-label="Tempat sebelumnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg></button>
        <p class="cover-count-num"><span class="cover-count-roll"><span data-cover-current>01</span></span><span class="cover-count-total"> / ${pad(slides.length)}</span></p>
        <button type="button" class="cover-arrow" data-cover-next aria-label="Tempat berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>
      </div>
      ${slides.map((s, i) => {
        const r = s.restaurant;
        const level = levelById(r.level);
        return html`<div class="cover-set ${i === 0 ? 'is-active' : ''}" data-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} dari ${slides.length}: ${r.name}" ${i ? html`aria-hidden="true" inert` : ''}>
          <div class="cover-mask"><h2 class="cover-name">${coverTitle(s.lines || [r.name])}</h2></div>
          <p class="cover-rating">
            <span class="cover-stars" aria-hidden="true">${Array.from({ length: level.stars }, () => star())}</span>${level.name}
          </p>
        </div>`;
      })}
      <!-- Foot: pinned to the bottom so it never pushes the title off centre.
           Location, copy and arrows share one top line. -->
      <div class="cover-foot">
        ${slides.map((s, i) => {
          const r = s.restaurant;
          return html`<div class="cover-set ${i === 0 ? 'is-active' : ''}" data-slide="${i}" ${i ? html`aria-hidden="true" inert` : ''}>
            <p class="cover-place">${icon('pin')}${r.area}, ${r.city}</p>
            <div class="cover-copy">
              <p class="cover-desc">${r.note}</p>
              <a href="/tempat/${r.slug}" class="cover-read" data-vt-link="${r.slug}">Baca ulasan<span class="visually-hidden"> ${r.name}</span></a>
            </div>
          </div>`;
        })}
      </div>
    </div>
  </section>`;

const mountCover = (root) => {
  const el = root.querySelector('[data-cover]');
  if (!el) return () => {};
  const slides = [...el.querySelectorAll('.cover-slide')];
  const sets = [...el.querySelectorAll('.cover-set')];
  const roller = el.querySelector('.cover-count-roll');
  const effect = EFFECTS[el.dataset.fx] || EFFECTS.bilah;
  const n = slides.length;
  let i = 0;
  let timer = null;
  let leaveTimer = null;
  let running = null; // the banner transition in flight, if any
  let held = false; // pointer on the arrows, keyboard focus inside, or tab hidden

  // Photograph: the incoming slide is drawn over the outgoing one by the
  // chosen effect, then becomes the active slide.
  const swapImage = (a, b, dir) => {
    b.classList.add('is-entering');
    b.removeAttribute('aria-hidden');
    let anims = [];
    let done = false;
    const commit = () => {
      if (done) return;
      done = true;
      anims.forEach((x) => x.cancel());
      a.classList.remove('is-active');
      a.setAttribute('aria-hidden', 'true');
      b.classList.remove('is-entering');
      b.classList.add('is-active');
      running = null;
    };
    if (prefersReducedMotion() || !b.animate) { commit(); return; }
    const fx = effect.build(dir);
    const base = { duration: effect.dur, fill: 'both' };
    anims = [
      b.animate(fx.b[0], { ...base, ...fx.b[1] }),
      a.animate(fx.a[0], { ...base, ...fx.a[1] }),
    ];
    anims[0].finished.then(commit, () => {});
    running = { finish: commit };
  };

  // Text: the outgoing set leaves (words rise out, upward) while the incoming
  // set arrives behind it. Two sets per slide (title + foot), by data-slide.
  const swapText = (to, from) => {
    sets.forEach((s) => {
      const j = Number(s.dataset.slide);
      s.classList.toggle('is-active', j === to);
      s.classList.toggle('is-leaving', j === from);
      s.toggleAttribute('inert', j !== to);
      if (j === to) s.removeAttribute('aria-hidden');
      else s.setAttribute('aria-hidden', 'true');
    });
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => sets.forEach((s) => s.classList.remove('is-leaving')), 1300);
  };

  // Counter: the numeral rolls like a mechanical counter.
  const roll = (k, dir) => {
    [...roller.children].slice(0, -1).forEach((c) => c.remove());
    const old = roller.lastElementChild;
    if (prefersReducedMotion()) { old.textContent = pad(k + 1); return; }
    const next = document.createElement('span');
    next.textContent = pad(k + 1);
    next.setAttribute('data-cover-current', '');
    old.removeAttribute('data-cover-current');
    roller.append(next);
    const o = { duration: 1100, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both' };
    old.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-dir * 110}%)` }], o)
      .finished.then(() => old.remove(), () => {});
    next.animate([{ transform: `translateY(${dir * 110}%)` }, { transform: 'none' }], { ...o, delay: 150 });
  };

  const show = (k, dir = 1) => {
    const from = i;
    const to = (k + n) % n;
    if (to === from) return;
    running?.finish();
    i = to;
    swapImage(slides[from], slides[to], dir);
    swapText(to, from);
    roll(to, dir);
  };

  // Play the first title in on load as well (the markup arrives active).
  sets.filter((s) => s.dataset.slide === '0').forEach((s) => {
    s.classList.remove('is-active');
    void s.offsetWidth;
    requestAnimationFrame(() => s.classList.add('is-active'));
  });

  // The cover always moves on its own. Under reduced motion the change is an
  // instant swap (CSS), not an animation.
  const tick = () => {
    clearTimeout(timer);
    if (held || document.hidden) return;
    timer = setTimeout(() => { show(i + 1, 1); tick(); }, INTERVAL);
  };
  const hold = (on) => { held = on; tick(); };
  // Arrows move one step and restart the clock; autoplay carries on after.
  const step = (d) => { show(i + d, d); tick(); };

  const nav = el.querySelector('.cover-nav');
  const onClick = (e) => {
    if (e.target.closest('[data-cover-prev]')) step(-1);
    if (e.target.closest('[data-cover-next]')) step(1);
  };
  const onKey = (e) => {
    if (!e.target.closest('.cover-nav')) return;
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); step(d); }
  };
  let x0 = null;
  const onTouchStart = (e) => { x0 = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  };
  // Pause only while the pointer rests on the arrows, or while a keyboard user
  // is inside the cover (a mouse click does not count as keyboard focus).
  const onNavEnter = () => hold(true);
  const onNavLeave = () => hold(el.contains(document.activeElement) && document.activeElement.matches(':focus-visible'));
  const onFocusIn = (e) => { if (e.target.matches(':focus-visible')) hold(true); };
  const onFocusOut = (e) => { if (!el.contains(e.relatedTarget)) hold(false); };
  const onVisibility = () => tick();

  el.addEventListener('click', onClick);
  el.addEventListener('keydown', onKey);
  el.addEventListener('touchstart', onTouchStart, { passive: true });
  el.addEventListener('touchend', onTouchEnd);
  nav.addEventListener('pointerenter', onNavEnter);
  nav.addEventListener('pointerleave', onNavLeave);
  el.addEventListener('focusin', onFocusIn);
  el.addEventListener('focusout', onFocusOut);
  document.addEventListener('visibilitychange', onVisibility);
  tick();
  return () => { clearTimeout(timer); clearTimeout(leaveTimer); running?.finish(); document.removeEventListener('visibilitychange', onVisibility); };
};

/* ---- Section 2: who is at the table ---------------------------------------
   Top: a quiet statement (mark and title on the left, a short uppercase
   note on the right). Below: the three pillars, dealt like posters. */
const doors = (counts) => html`
  <section class="doors" aria-labelledby="doors-title">
    <div class="ma-stage wrap">
      ${frame({ id: 'fr-ma' })}
      <div class="ma">
      <h2 id="doors-title" class="ma-title" data-reveal="lines">Kami menilai,<br />bukan <em class="accent">memuji</em></h2>
      <div class="ma-copy" data-reveal="rise" data-delay="200">
        <p>Bakul 9 adalah lembaga penilai tempat makan di Indonesia. Setiap tempat kami datangi tanpa pemberitahuan, kami bayar sendiri, lalu kami catat dengan 9 kriteria. Hasilnya kami susun menurut siapa yang duduk di meja: bareng keluarga, berdua, atau sendiri.</p>
        <a href="/tentang" class="btn-gold ma-more">Lihat detail ${icon('arrow')}</a>
      </div>
      </div>
    </div>
    <ul class="deck" data-reveal="deal" data-deck role="list" aria-label="Tiga koleksi">
      ${COLLECTIONS.map((c, i) => {
        const p = POSTERS[c.id];
        return html`<li class="poster poster--${p.layout}" style="--k:${i}">
          <a href="/panduan?momen=${c.id}" class="poster-link">
            <span class="poster-media media">${img(p.image, { alt: '', sizes: '(min-width: 760px) 26vw, 78vw', position: p.position })}</span>
            <span class="poster-shade" aria-hidden="true"></span>
            <span class="poster-glare" aria-hidden="true"></span>
            <h3 class="poster-head">${p.head}</h3>
            <span class="poster-tag">
              <span class="poster-tag-name">${c.short}</span>
              <span class="poster-tag-count"><b>${counts[c.id] || 0}</b> tempat</span>
              <span class="poster-tag-go" aria-hidden="true">${icon('arrow')}</span>
            </span>
          </a>
        </li>`;
      })}
    </ul>
  </section>`;

/* ---- Hero to section 2: the shared rise (components/rise.js) ------------ */
const mountCoverScroll = (root) => mountRise(root.querySelector('[data-cover]'), root.querySelector('.doors'), [
  { prop: '--lift-count', depth: 0.5, ease: 0.12 },
  { prop: '--lift-title', depth: 0.68, ease: 0.07 },
  { prop: '--lift-rating', depth: 0.78, ease: 0.055 },
  { prop: '--lift-foot', depth: 0.95, ease: 0.09 },
]);

/* ---- Section 3: Cerita dari Dapur -----------------------------------------
   Three stories as blades, like bamboo strips in a bakul. One is open (a 4:5
   photograph with its badges top-left; date, title, summary and link at the
   foot), the other two are narrow strips with a number and the title
   running up. Pointer or keyboard focus opens a strip; on touch the first
   tap opens it and the second follows the link. Below 960px every card is
   open in a swipeable row (pages.css). */
const blade = (s, pillars, i) => {
  const pillar = pillars.find((p) => p.id === s.pillar);
  const video = s.format === 'video';
  return html`<li class="blade${i === 0 ? ' is-open' : ''}">
    <a href="/cerita/${s.slug}" class="blade-link">
      <span class="blade-media media graded">${img(s.cover, { alt: '', sizes: '(min-width: 960px) 30rem, 78vw', ratio: 4 / 5, max: 1080 })}</span>
      <span class="blade-shade" aria-hidden="true"></span>
      <span class="blade-strip" aria-hidden="true">
        <span class="blade-no">${pad(i + 1)}</span>
        <span class="blade-short">${s.short || s.title}</span>
      </span>
      <span class="blade-body">
        <span class="blade-tags">
          ${pillar ? html`<span class="blade-tag">${pillar.name}</span>` : ''}
          ${video ? html`<span class="blade-tag">${icon('play')}Video</span>` : ''}
        </span>
        <span class="blade-text">
          <span class="blade-date t-meta">${longDate(s.date)}</span>
          <h3 class="blade-title">${gildTitle(s)}</h3>
          <span class="blade-summary">${s.summary}</span>
          <span class="blade-foot">
            <span class="blade-cta">${video ? 'Tonton video' : 'Baca cerita'} ${icon('arrow')}</span>
            <span class="blade-length">${video ? s.duration : `${s.minutes} menit baca`}</span>
          </span>
        </span>
      </span>
    </a>
  </li>`;
};

const kitchen = (stories, pillars) => html`
  <section class="kitchen section" aria-labelledby="kitchen-title">
    <div class="wrap kitchen-grid">
      <div class="kitchen-intro">
        <div class="kitchen-head">
          <h2 id="kitchen-title" class="kitchen-title" data-reveal="lines">Cerita dari<br /><em class="accent">Dapur</em></h2>
          <p class="kitchen-copy" data-reveal="rise" data-delay="150">Juru masak, hidangan, dan teknik di balik tempat-tempat dalam seleksi kami. Setiap cerita kami tulis setelah melihat langsung prosesnya di dapur, dari bahan pertama sampai hidangan tersaji.</p>
        </div>
        <a href="/cerita" class="btn-gold btn-gold--lg kitchen-all" data-reveal="rise" data-delay="250">Lihat semua cerita ${icon('arrow')}</a>
      </div>
      <ul class="blades" data-blades role="list" aria-label="Tiga cerita terbaru" data-reveal="rise" data-delay="120">
        ${stories.slice(0, 3).map((s, i) => blade(s, pillars, i))}
      </ul>
    </div>
  </section>`;

const mountBlades = (root) => {
  const list = root.querySelector('[data-blades]');
  if (!list) return () => {};
  const blades = [...list.querySelectorAll('.blade')];
  const wide = window.matchMedia('(min-width: 960px)');
  const open = (b) => {
    if (!b || b.classList.contains('is-open')) return;
    blades.forEach((x) => x.classList.toggle('is-open', x === b));
  };
  const onOver = (e) => { if (e.pointerType === 'mouse' && wide.matches) open(e.target.closest('.blade')); };
  const onFocus = (e) => { if (wide.matches) open(e.target.closest('.blade')); };
  // A tap on a closed strip opens it; the router ignores prevented clicks.
  const onClick = (e) => {
    const b = e.target.closest('.blade');
    if (wide.matches && b && !b.classList.contains('is-open')) { e.preventDefault(); open(b); }
  };
  list.addEventListener('pointerover', onOver);
  list.addEventListener('focusin', onFocus);
  list.addEventListener('click', onClick);
  return () => {
    list.removeEventListener('pointerover', onOver);
    list.removeEventListener('focusin', onFocus);
    list.removeEventListener('click', onClick);
  };
};

/* ---- Explore: a taste of the guide, then the way in -------------------------
   A few places as a horizontal carousel (the highest rated ones not already
   on the cover), ending in a "Lihat semua" card that opens Panduan. Each
   card keeps its own save button. */
const LEVEL_RANK = { dikejar: 3, belok: 2, mampir: 1 };
const EXPLORE_COUNT = 5;
const tasteCard = (r) => {
  const level = levelById(r.level);
  return html`<li class="taste">
    <a href="/tempat/${r.slug}" class="taste-link" data-vt-link="${r.slug}">
      <span class="taste-media media" data-vt="${r.slug}">${img(r.hero, { alt: '', sizes: '(min-width: 760px) 19rem, 68vw', ratio: 3 / 4, max: 1080 })}</span>
      <span class="taste-shade" aria-hidden="true"></span>
      <span class="taste-body">
        <span class="taste-stars" role="img" aria-label="${level.name}">${Array.from({ length: level.stars }, () => star())}</span>
        <span class="taste-name">${r.name}</span>
        <span class="taste-place">${icon('pin')}${r.area}, ${r.city}</span>
      </span>
    </a>
    <span class="taste-save">${saveButton(r, { variant: 'icon' })}</span>
  </li>`;
};

const explore = (all, coverSlugs) => {
  const picks = all
    .filter((r) => !coverSlugs.includes(r.slug))
    .sort((a, b) => (LEVEL_RANK[b.level] || 0) - (LEVEL_RANK[a.level] || 0))
    .slice(0, EXPLORE_COUNT);
  // Three of the places not in the carousel, fanned on the last card.
  const more = all.filter((r) => !picks.includes(r)).slice(0, 3);
  return html`
  <section class="explore section" aria-labelledby="explore-title" data-explore>
    <div class="wrap explore-head">
      <div class="explore-copy">
        <h2 id="explore-title" class="explore-title" data-reveal="lines">Cari meja <em class="accent">berikutnya</em></h2>
      </div>
      <!-- Right column: the description, with the arrows under it -->
      <div class="explore-side">
        <p class="explore-text" data-reveal="rise" data-delay="150">Yang tampil di sini baru sebagian. Di Panduan, setiap tempat punya tingkat, catatan 9 kriteria, dan cerita dari kunjungan kami.</p>
        <div class="explore-nav">
        <button type="button" class="explore-arrow" data-explore-prev aria-label="Tempat sebelumnya" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg></button>
        <button type="button" class="explore-arrow" data-explore-next aria-label="Tempat berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>
        </div>
      </div>
    </div>
    <ul class="explore-track" data-explore-track role="list" aria-label="Sebagian tempat dalam Panduan">
      ${picks.map(tasteCard)}
      <li class="taste taste--all">
        <a href="/panduan" class="taste-all">
          <span class="taste-all-fan" aria-hidden="true">${more.map((r) => html`<span class="taste-all-thumb media">${img(r.hero, { alt: '', sizes: '8rem', ratio: 4 / 5, max: 480 })}</span>`)}</span>
          <span class="taste-all-foot">
            <span class="taste-all-title">Lihat semua <em class="accent">tempat</em></span>
            <span class="taste-all-go" aria-hidden="true">${icon('arrow')}</span>
          </span>
        </a>
      </li>
    </ul>
      ${frame({ id: 'fr-close', className: 'frame--foot' })}
  </section>`;
};

/* Carousel: native horizontal scroll (swipe, trackpad, keyboard), with
   arrows that step one card. */
const mountExplore = (root) => {
  const el = root.querySelector('[data-explore]');
  if (!el) return () => {};
  const track = el.querySelector('[data-explore-track]');
  const prev = el.querySelector('[data-explore-prev]');
  const next = el.querySelector('[data-explore-next]');
  const stepSize = () => {
    const first = track.querySelector('.taste');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first ? first.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const x = track.scrollLeft;
    prev.disabled = x <= 2;
    next.disabled = x >= max - 2;
  };
  const go = (d) => track.scrollBy({ left: d * stepSize(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  const onPrev = () => go(-1);
  const onNext = () => go(1);
  prev.addEventListener('click', onPrev);
  next.addEventListener('click', onNext);
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
  return () => removeEventListener('resize', update);
};

export async function render() {
  const [slides, stories, pillars, all] = await Promise.all([getCoverSlides(), getStories(), getPillars(), searchRestaurants({})]);
  const counts = countByOccasion();
  return {
    title: '',
    theme: 'over-hero',
    html: html`<div class="cover-stage">${cover(slides)}${doors(counts)}</div>${kitchen(stories, pillars)}${explore(all, slides.map((c) => c.slug))}`,
    mount(root) {
      const unCover = mountCover(root);
      const unExplore = mountExplore(root);
      const unDeck = mountDeck(root);
      const unScroll = mountCoverScroll(root);
      const unBlades = mountBlades(root);
      return () => { unCover(); unExplore(); unDeck(); unScroll(); unBlades(); };
    },
  };
}
