import { html, announce } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { hydrate } from '../lib/hydrate.js';
import { setQuery } from '../lib/router.js';
import { icon } from '../components/graphics.js';
import { placeCard, skeletonPlaces } from '../components/ui.js';
import { COLLECTIONS } from '../data/standards.js';
import { searchRestaurants } from '../services/api.js';

const FIELDS = ['q', 'momen', 'urut'];

/* Pilar badges and the sort menu: the only controls besides search. */
const PILLAR_BADGES = [{ id: '', label: 'Semua' }, ...COLLECTIONS.map((c) => ({ id: c.id, label: c.short }))];
const SORTS = [
  { id: '', label: 'Rekomendasi' },
  { id: 'bintang-tertinggi', label: 'Bintang terbanyak' },
  { id: 'bintang-terendah', label: 'Bintang tersedikit' },
  { id: 'harga-terendah', label: 'Harga terendah' },
  { id: 'harga-tertinggi', label: 'Harga tertinggi' },
];

const resultsMarkup = (list, state) => {
  if (!list.length) {
    return html`<div class="empty">
      <p class="t-h3">Belum ada tempat yang cocok.</p>
      <p class="t-body t-muted">${state.q ? html`Pencarian “${state.q}” dengan saringan ini belum menemukan tempat dalam seleksi kami. ` : ''}Coba kurangi saringan, atau cari nama hidangan seperti rendang, soto, atau sate.</p>
      <button type="button" class="btn" data-reset>Hapus semua saringan</button>
    </div>`;
  }
  return html`<div class="pc-grid">${list.map((r, i) => placeCard(r, { index: i }))}</div>`;
};

const summary = (n) => html`${n} tempat`;

const search = (state) => searchRestaurants({ text: state.q, occasion: state.momen, sort: state.urut });

export async function render(ctx) {
  const { query } = ctx;
  const state = Object.fromEntries(FIELDS.map((f) => [f, query.get(f) || '']));
  const initial = await search(state);

  return {
    title: 'Panduan',
    html: html`
      <section class="gd-hero" aria-labelledby="guide-title">
        <div class="wrap gd-hero-in">
          ${backLink(ctx, '/')}
          <div class="ab-hero-copy gd-copy">
            <h1 id="guide-title" class="ab-title" data-reveal="lines">Cari tempat <em class="accent">makan</em></h1>
            <p class="ab-lead" data-reveal="rise" data-delay="150">Seleksi Bakul 9 tahun ini. Setiap tempat sudah kami datangi tiga kali, tanpa pemberitahuan.</p>
          </div>
        </div>
      </section>

      <section class="wrap gd-results" aria-labelledby="results-title">
        <div class="gd-bar" data-controls>
          <form class="gd-search" role="search" aria-label="Cari di Panduan" data-form>
            <label for="q" class="visually-hidden">Cari restoran, area, atau hidangan</label>
            ${icon('search', 'gd-search-icon')}
            <input id="q" name="q" type="search" class="gd-search-input" value="${state.q}" placeholder="Cari restoran, area, atau hidangan" autocomplete="off" enterkeyhint="search" />
          </form>
          <div class="gd-right">
            <h2 id="results-title" class="visually-hidden" aria-live="polite" data-summary>${summary(initial.length)}</h2>
            <div class="gd-sort" data-sort>
              <button type="button" class="gd-chip gd-chip--icon${state.urut ? ' is-set' : ''}" aria-haspopup="true" aria-expanded="false" aria-controls="gd-sort-menu" aria-label="Urutkan" data-sort-toggle>${icon('filter')}</button>
              <fieldset class="gd-sort-menu" id="gd-sort-menu" hidden data-sort-menu>
                <legend class="visually-hidden">Urutkan</legend>
                ${SORTS.map((o) => html`<label class="gd-opt"><input type="radio" name="urut" value="${o.id}" ${o.id === state.urut ? 'checked' : ''} /><span>${o.label}</span></label>`)}
              </fieldset>
            </div>
            <div class="gd-pills-scroll">
              <fieldset class="gd-pills">
                <legend class="visually-hidden">Pilar</legend>
                ${PILLAR_BADGES.map((o) => html`<label class="gd-pill"><input type="radio" name="momen" value="${o.id}" ${o.id === state.momen ? 'checked' : ''} /><span class="gd-chip">${o.label}</span></label>`)}
              </fieldset>
            </div>
          </div>
        </div>
        <div data-results>${resultsMarkup(initial, state)}</div>
      </section>`,

    mount(root, ctx) {
      const form = root.querySelector('[data-form]');
      const controls = root.querySelector('[data-controls]');
      const results = root.querySelector('[data-results]');
      const summaryEl = root.querySelector('[data-summary]');
      const input = root.querySelector('#q');
      let req = 0;
      let debounce;

      const read = () => ({
        q: input.value.trim(),
        momen: controls.querySelector('input[name="momen"]:checked')?.value || '',
        urut: controls.querySelector('input[name="urut"]:checked')?.value || '',
      });

      const run = async () => {
        const s = read();
        setQuery(s);
        const id = ++req;
        results.setAttribute('aria-busy', 'true');
        results.classList.add('is-loading');
        const t = setTimeout(() => { if (id === req) results.innerHTML = html`<div class="pc-grid">${skeletonPlaces(4)}</div>`.toString(); }, 220);
        const list = await search(s);
        clearTimeout(t);
        if (id !== req) return;
        results.innerHTML = resultsMarkup(list, s).toString();
        results.classList.remove('is-loading');
        results.removeAttribute('aria-busy');
        summaryEl.innerHTML = summary(list.length).toString();
        hydrate(results);
        announce(`${list.length} tempat ditemukan`);
      };

      form.addEventListener('submit', (e) => { e.preventDefault(); input.blur(); run(); });
      input.addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(run, 260); });
      // Sort: an icon button that opens a short list of choices.
      const sortBox = controls.querySelector('[data-sort]');
      const sortBtn = sortBox.querySelector('[data-sort-toggle]');
      const sortMenu = sortBox.querySelector('[data-sort-menu]');
      const setSort = (open) => {
        sortMenu.hidden = !open;
        sortBtn.setAttribute('aria-expanded', String(open));
        if (open) (sortMenu.querySelector('input:checked') || sortMenu.querySelector('input')).focus();
      };
      sortBtn.addEventListener('click', () => setSort(sortMenu.hidden));
      const onDoc = (e) => { if (!sortMenu.hidden && !sortBox.contains(e.target)) setSort(false); };
      const onKey = (e) => { if (e.key === 'Escape' && !sortMenu.hidden) { setSort(false); sortBtn.focus(); } };
      document.addEventListener('click', onDoc);
      document.addEventListener('keydown', onKey);
      sortMenu.addEventListener('click', (e) => { if (e.target.closest('.gd-opt') && e.detail > 0) { setSort(false); sortBtn.focus(); } });
      controls.addEventListener('change', (e) => {
        if (e.target.name === 'urut') sortBtn.classList.toggle('is-set', !!e.target.value);
        run();
      });
      root.addEventListener('click', (e) => {
        if (!e.target.closest('[data-reset]')) return;
        input.value = '';
        controls.querySelector('input[name="momen"][value=""]').checked = true;
        run();
        input.focus();
      });

      if (ctx.query.get('fokus') === 'cari') {
        setQuery({ fokus: '' });
        requestAnimationFrame(() => input.focus());
      }
      return () => { clearTimeout(debounce); document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
    },
  };
}
