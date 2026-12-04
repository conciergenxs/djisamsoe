import { html, announce } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { img } from '../lib/image.js';
import { hydrate } from '../lib/hydrate.js';
import { setQuery } from '../lib/router.js';
import { icon } from '../components/graphics.js';
import { restaurantCard, occasionFacts } from '../components/ui.js';
import { COLLECTIONS, collectionById } from '../data/standards.js';
import { searchRestaurants } from '../services/api.js';
import * as notFound from './not-found.js';

const grid = (list, id) =>
  html`<div class="r-grid">${list.map((r, i) => restaurantCard(r, { index: i, extra: occasionFacts(r, id) }))}</div>`;

export async function render(ctx) {
  const c = collectionById(ctx.params.id);
  if (!c) return notFound.render(ctx);
  const all = await searchRestaurants({ occasion: c.id });
  const cities = [...new Set(all.map((r) => r.city))].sort((a, b) => a.localeCompare(b, 'id'));
  const city = cities.includes(ctx.query.get('kota')) ? ctx.query.get('kota') : '';
  const list = city ? all.filter((r) => r.city === city) : all;
  const others = COLLECTIONS.filter((x) => x.id !== c.id);

  return {
    title: c.name,
    theme: 'over-hero',
    html: html`
      <section class="c-hero c-hero--${c.id}" aria-labelledby="c-title">
        <div class="c-hero-media media graded" data-parallax="0.06">${img(c.image, { alt: c.imageAlt, sizes: '100vw', eager: true })}</div>
        <div class="c-hero-shade" aria-hidden="true"></div>
        <div class="wrap c-top">${backLink(ctx, '/panduan')}</div>
        <div class="wrap c-hero-content">
          <p class="hero-kicker" data-reveal="fade">Mau makan sama siapa?</p>
          <h1 id="c-title" class="t-display c-title" data-reveal="lines" data-delay="100">${c.name}</h1>
          ${c.subtitle ? html`<p class="t-h4 t-italic t-muted" data-reveal="fade" data-delay="300">dan ${c.subtitle}</p>` : ''}
        </div>
      </section>

      <section class="wrap c-intro section-tight" aria-labelledby="c-watch">
        <p class="t-lead c-intro-text" data-reveal="rise">${c.intro}</p>
        <div class="c-watch">
          <h2 id="c-watch" class="t-h4">Yang kami catat untuk momen ini</h2>
          <ol class="watch-list" role="list">
            ${c.watch.map((w, i) => html`<li data-reveal="rise" data-delay="${i * 90}"><span class="watch-n" aria-hidden="true">${i + 1}</span><div><p class="t-label">${w.label}</p><p class="t-small t-muted">${w.body}</p></div></li>`)}
          </ol>
        </div>
      </section>

      <section class="wrap results" aria-labelledby="c-results">
        <div class="results-bar">
          <h2 id="c-results" class="results-summary" aria-live="polite" data-summary><span class="results-count">${list.length} tempat</span></h2>
          <div class="choices" role="radiogroup" aria-label="Saring berdasarkan kota">
            ${['', ...cities].map((x) => html`<label class="choice"><input type="radio" name="kota" value="${x}" ${x === city ? 'checked' : ''} /><span>${x || 'Semua kota'}</span></label>`)}
          </div>
        </div>
        <div data-results>${grid(list, c.id)}</div>
      </section>

      <section class="wrap other-moments section" aria-labelledby="other-title">
        <h2 id="other-title" class="t-meta">Momen lain</h2>
        <ul role="list" class="other-list">
          ${others.map((o) => html`<li><a href="/koleksi/${o.id}" class="big-link">
            <span class="big-link-media media media--3x2 graded" aria-hidden="true">${img(o.image, { alt: '', sizes: '240px', ratio: 3 / 2, max: 720 })}</span>
            <span class="t-h2">${o.name}</span>${icon('arrow', 'big-link-arrow')}
          </a></li>`)}
        </ul>
      </section>`,

    mount(root) {
      const results = root.querySelector('[data-results]');
      const summary = root.querySelector('[data-summary]');
      root.querySelector('.results-bar').addEventListener('change', (e) => {
        if (e.target.name !== 'kota') return;
        const v = e.target.value;
        setQuery({ kota: v });
        const filtered = v ? all.filter((r) => r.city === v) : all;
        results.innerHTML = grid(filtered, c.id).toString();
        summary.innerHTML = `<span class="results-count">${filtered.length} tempat</span>`;
        hydrate(results);
        announce(`${filtered.length} tempat`);
      });
    },
  };
}
