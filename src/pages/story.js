import { html, announce } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { img } from '../lib/image.js';
import { longDate } from '../lib/format.js';
import { icon } from '../components/graphics.js';
import { frame } from '../components/frame.js';
import { mountRise } from '../components/rise.js';
import { storyTile, gildTitle } from '../components/ui.js';
import { getStory, getStories, getPillars } from '../services/api.js';
import * as notFound from './not-found.js';

/* Story page: an immersive read. The cover fills the screen with the
   title, standfirst and byline; the story rises over it in the home page's
   slats under the gold frame, on one reading measure; its photographs sit
   in the column, a little wider than the text. It ends with share, then more
   stories, closed by the frame above the footer. A thin gold line under
   the header tracks how far into the story the reader is. */

const block = (b) => {
  if (b.type === 'p') return html`<p data-reveal="rise">${b.text}</p>`;
  if (b.type === 'quote') {
    return html`<blockquote class="st-quote" data-reveal="rise">
      <p><span class="st-quote-mark" aria-hidden="true">&ldquo;</span>${b.text}<span class="st-quote-mark" aria-hidden="true">&rdquo;</span></p>
      <footer>${b.by}</footer>
    </blockquote>`;
  }
  if (b.type === 'image') {
    return html`<figure class="st-figure">
      <div class="st-figure-media media media--3x2 graded" data-reveal="unveil">${img(b.key, { alt: b.alt, sizes: '(min-width: 1000px) 54rem, 92vw', ratio: 3 / 2 })}</div>
      ${b.caption ? html`<figcaption>${b.caption}</figcaption>` : ''}
    </figure>`;
  }
  return '';
};

export async function render(ctx) {
  const s = await getStory(ctx.params.slug);
  if (!s) return notFound.render(ctx);
  const [pillars, all] = await Promise.all([getPillars(), getStories()]);
  const pillar = pillars.find((p) => p.id === s.pillar);
  // Four more stories, starting after this one so every story shows a different set.
  const i = all.findIndex((x) => x.slug === s.slug);
  const more = [...all.slice(i + 1), ...all.slice(0, i)].slice(0, 4);
  const isVideo = s.format === 'video';

  return {
    title: s.title,
    theme: 'over-hero',
    html: html`
      <article class="st-page" aria-labelledby="story-title">
        <div class="st-progress" aria-hidden="true"><span data-progress></span></div>
        <div class="rp-stage">
        <header class="rp-hero p-hero st-hero" data-st-hero>
          <div class="p-hero-media">
            <div class="media graded">${img(s.cover, { alt: s.coverAlt, sizes: '100vw', eager: true, position: s.coverPosition })}</div>
          </div>
          <div class="st-shade" aria-hidden="true"></div>
          <div class="wrap rp-top">
            ${backLink(ctx, '/cerita')}
          </div>
          <div class="wrap rp-hero-in st-hero-in">
            ${pillar ? html`<p class="st-hero-tags" data-reveal="fade"><span class="blade-tag">${pillar.name}</span></p>` : ''}
            <h1 id="story-title" class="st-title" data-reveal="lines" data-delay="80">${gildTitle(s)}</h1>
            <p class="st-standfirst" data-reveal="rise" data-delay="160">${s.summary}</p>
            ${isVideo ? html`<button type="button" class="st-play" data-reveal="rise" data-delay="220">
              <span class="st-play-ring" aria-hidden="true">${icon('play')}</span>
              <span>Putar video</span><span class="st-play-time">${s.duration}</span>
            </button>` : ''}
            <p class="st-byline" data-reveal="fade" data-delay="260">
              <span>Oleh ${s.contributor}</span><span class="st-byline-meta"><span>${longDate(s.date)}</span>${isVideo ? '' : html`<span>${s.minutes} menit baca</span>`}</span>
            </p>
          </div>
        </header>

        <section class="rp-ed st-body" aria-label="Cerita" data-story-body>
          <div class="rp-ed-stage">
            ${frame({ id: 'fr-st' })}
            <div class="wrap">
              <div class="st-prose">
                ${s.body.map(block)}
                <footer class="st-end" data-reveal="rise">
                  <button type="button" class="rp-act" data-share>${icon('share')}<span data-share-label>Bagikan cerita</span></button>
                </footer>
              </div>
            </div>
          </div>
        </section>
        </div>

        <section class="rp-more" aria-labelledby="more-title">
          <div class="wrap">
            <div class="rp-more-head">
              <h2 id="more-title" class="rp-h2" data-reveal="lines">Cerita <em class="accent">lainnya</em></h2>
            </div>
            <div class="pc-grid">${more.map((x, k) => storyTile(x, pillars, { index: k }))}</div>
            <div class="rp-more-foot" data-reveal="rise"><a href="/cerita" class="btn-gold">Lihat semua cerita ${icon('arrow')}</a></div>
          </div>
          ${frame({ id: 'fr-st-close', className: 'frame--foot' })}
        </section>
      </article>`,

    mount(root) {
      // The home page's hero exit: pinned cover, the story rising over it.
      const rise = mountRise(root.querySelector('[data-st-hero]'), root.querySelector('[data-story-body]'), [
        { prop: '--lift-back', depth: 0.5, ease: 0.12 },
        { prop: '--lift-tags', depth: 0.8, ease: 0.12, easeBack: 0.065 },
        { prop: '--lift-title', depth: 0.8, ease: 0.09, easeBack: 0.09 },
        { prop: '--lift-foot', depth: 0.8, ease: 0.065, easeBack: 0.12 },
      ]);

      // Reading line: 0 as the story starts rising, 1 at its last line.
      const bar = root.querySelector('[data-progress]');
      const body = root.querySelector('[data-story-body]');
      let raf = 0;
      const progress = () => {
        raf = 0;
        const r = body.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height)));
        bar.style.transform = `scaleX(${p.toFixed(4)})`;
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(progress); };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      progress();

      const shareLabel = root.querySelector('[data-share-label]');
      const share = async () => {
        const data = { title: `${s.title}, Bakul 9`, text: s.summary, url: location.href };
        if (navigator.share) {
          try { await navigator.share(data); } catch { /* closed by the user */ }
          return;
        }
        try {
          await navigator.clipboard.writeText(location.href);
          shareLabel.textContent = 'Tautan disalin';
          announce('Tautan disalin');
          setTimeout(() => { shareLabel.textContent = 'Bagikan cerita'; }, 2200);
        } catch { announce('Tautan tidak bisa disalin'); }
      };
      const onClick = (e) => { if (e.target.closest('[data-share]')) share(); };
      root.addEventListener('click', onClick);
      return () => {
        rise();
        cancelAnimationFrame(raf);
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        root.removeEventListener('click', onClick);
      };
    },
  };
}
