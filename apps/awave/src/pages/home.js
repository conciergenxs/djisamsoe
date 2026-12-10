import { html, $, $$, scrollDriven } from '../lib/dom.js';
import { CHANNELS, NEW_PODCASTS, NEW_PLAYLISTS } from '../data/awave.js';
import { newList, mountNewList } from '../components/media.js';
import { banner, mountBanner, RULER_LO, RULER_HI, RULER_PX } from '../components/banner.js';
import { initReveal } from '../lib/motion.js';
import { mark, awaveIcon } from '../components/brand.js';

const TILT = [-1.4, 1.1, -0.7];

/* Channel cards. They only introduce each channel: episodes already live in
   the banner, New on A Wave and the channel pages. A white card: the
   name and the way in on top, the photo with the channel's line filling
   the rest. Each card is one link to its channel (the name's link stretches
   over it). */
const card = (c, i) => html`
  <article class="cd" style="--tilt:${TILT[i]}deg;--i:${i}" data-channel="${c.id}">
    <div class="cd-hd">
      <h3 class="cd-name"><a href="/${c.id}">${mark(c)}</a></h3>
      <span class="btn">Masuk channel</span>
    </div>
    <div class="cd-scr">
      <img src="${c.card.src}" srcset="${c.card.small} 1280w, ${c.card.src} 1920w" sizes="(max-width: 860px) 420px, 60vw" style="object-position:${c.card.pos}" alt="" loading="lazy" />
      <p class="cd-cap">${c.desc}</p>
    </div>
  </article>`;

// New on A Wave: one list, the newest podcasts and playlists mixed (see
// newList in media.js).
const NEW = [...NEW_PODCASTS, ...NEW_PLAYLISTS].sort((x, y) => (x.released < y.released ? 1 : -1));

// A frequency scale: hairline, ticks, numbers every 2 MHz and a red needle.
const ruler = (cls = '') => {
  const nums = [];
  for (let f = RULER_LO + 2; f < RULER_HI; f += 2) nums.push(html`<span style="left:${(f - RULER_LO) * RULER_PX}px">${f}</span>`);
  return html`<div class="chs-ruler ${cls}"><div class="chs-ruler-in" style="width:${(RULER_HI - RULER_LO) * RULER_PX}px">${nums}</div><span class="chs-needle"></span></div>`;
};

// The sheet that slides over the banner. Its top edge is a frequency scale.
const sheet = () => html`<div class="chs-sheet" aria-hidden="true">${ruler()}</div>`;


/*
 * Hand-off from the channels to New on A Wave, in the same language as the
 * banner's hand-off to the channels: the paper comes up as a sheet over the
 * ink, tilted, and levels out as it rises; the channel cards sink back under
 * it. The tilt mirrors the first one (it pivots on the top-left corner).
 */
const handToList = (root) => {
  const paper = $('.paper', root);
  const sheet = $('.nw-sheet', root);
  const stack = $('.chs-stack', root);
  // The paper's edge is a frequency scale too. It tunes in to the channel of
  // the newest item, with the needle parked over that item's channel stamp.
  const rulerIn = $('.nw-ruler .chs-ruler-in', root);
  const needle = $('.nw-ruler .chs-needle', root);
  const stampEl = $('.nl-r .nc-ch', root);
  const freq = CHANNELS.find((c) => c.id === NEW[0]?.channelId)?.freq ?? (RULER_LO + RULER_HI) / 2;
  if (!paper || !sheet || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const css = scrollDriven();
  let raf = 0; let last = -1;
  const step = () => {
    raf = 0;
    const vh = innerHeight;
    const top = paper.getBoundingClientRect().top;
    // 0 while the paper's edge is below the fold, 1 once it has risen to a
    // third of the screen.
    const c = Math.max(0, Math.min(1, (vh - top) / (vh * 0.67)));
    const e = c * c * (3 - 2 * c);
    if (Math.abs(e - last) < 0.001) return;
    last = e;
    // Touch screens: the sheet and the cards run as scroll-driven animations (home.css).
    if (!css) {
      sheet.style.setProperty('--pin', e.toFixed(3));
      stack?.style.setProperty('--sink', e.toFixed(3));
    }
    if (rulerIn && needle) {
      const r = stampEl?.getBoundingClientRect();
      const nx = r && r.width ? r.left + r.width / 2 : innerWidth / 2;
      needle.style.transform = `translateX(${nx.toFixed(1)}px)`;
      rulerIn.style.transform = `translateX(${(nx - (freq - RULER_LO) * RULER_PX - (1 - e) * 520).toFixed(1)}px)`;
    }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  const resize = () => { last = -1; kick(); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', resize);
  step();
  return () => { cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', resize); };
};

export const render = (ctx) => {
  return {
  title: '',
  html: html`
    ${banner()}

    <section class="chs" aria-labelledby="chs-title">
      ${sheet()}
      <div class="chs-head">
        <h2 id="chs-title" class="h2 rise" data-reveal><span class="w"><i style="--d:0">Pick</i></span> <span class="w"><i style="--d:80">Your</i></span> <span class="w"><i style="--d:160"><em>Channel</em></i></span></h2>
      </div>
      <div class="chs-stack">${CHANNELS.map(card)}</div>
    </section>

    <div class="paper">
      <div class="nw-sheet" aria-hidden="true">${ruler('nw-ruler')}</div>
      <section class="nw" aria-labelledby="nw-title">
        <h2 id="nw-title" class="h2 nw-t rise" data-reveal><span class="w"><i style="--d:0">New</i></span> <span class="w"><i style="--d:80">on</i></span> ${awaveIcon('nw-logo', 'A Wave')}</h2>
        ${newList(NEW)}
      </section>
    </div>`,
  mount(root) {
    const stopBanner = mountBanner(root);
    // Clicking a card anywhere opens its channel (the name is the real link).
    $$('.cd', root).forEach((cd) => cd.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      $('.cd-name a', cd).click();
    }));
    const stopList = mountNewList(root);
    const stopHand = handToList(root);
    const stopReveal = initReveal(root);
    return () => { stopReveal(); stopBanner(); stopList(); stopHand(); };
  },
  };
};
