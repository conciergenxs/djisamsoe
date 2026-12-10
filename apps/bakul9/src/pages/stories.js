import { html, announce } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { hydrate } from '../lib/hydrate.js';
import { setQuery } from '../lib/router.js';
import { icon } from '../components/graphics.js';
import { storyTile } from '../components/ui.js';
import { getStories, getPillars } from '../services/api.js';

/**
 * Cerita listing, laid out like Panduan: a short hero, one bar (search on
 * the left, pilar badges and a sort menu on the right), then the photo
 * cards four to a row. The pilar badges come from PILLARS, so the page
 * follows when the content pillars change.
 */
const FIELDS = ['q', 'topik', 'urut'];
const SORTS = [
  { id: '', label: 'Terbaru' },
  { id: 'terlama', label: 'Terlama' },
  { id: 'singkat', label: 'Paling singkat' },
];

const fold = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const pick = (stories, { q, topik, urut }) => {
  const words = fold(q).split(/\s+/).filter(Boolean);
  const list = stories.filter((s) => {
    if (topik === 'video' ? s.format !== 'video' : topik && s.pillar !== topik) return false;
    const hay = fold([s.title, s.summary].join(' '));
    return words.every((w) => hay.includes(w));
  });
  if (urut === 'terlama') return list.reverse();   // getStories is newest first
  if (urut === 'singkat') return list.sort((a, b) => a.minutes - b.minutes);
  return list;
};

const resultsMarkup = (list, state, pillars) => {
  if (!list.length) {
    return html`<div class="empty">
      <p class="t-h3">Belum ada cerita yang cocok.</p>
      <p class="t-body t-muted">${state.q ? html`Pencarian “${state.q}” dengan saringan ini belum menemukan cerita. ` : ''}Coba kurangi saringan, atau cari nama hidangan seperti rendang, soto, atau sate.</p>
      <button type="button" class="btn" data-reset>Hapus semua saringan</button>
    </div>`;
  }
  return html`<div class="pc-grid">${list.map((s, i) => storyTile(s, pillars, { index: i }))}</div>`;
};

const summary = (n) => html`${n} cerita`;

export async function render(ctx) {
  const { query } = ctx;
  const [stories, pillars] = await Promise.all([getStories(), getPillars()]);
  // The Video chip shows only once there is a video to show.
  const topics = [
    { id: '', label: 'Semua' },
    ...pillars.map((p) => ({ id: p.id, label: p.name })),
    ...(stories.some((s) => s.format === 'video') ? [{ id: 'video', label: 'Video' }] : []),
  ];
  const state = Object.fromEntries(FIELDS.map((f) => [f, query.get(f) || '']));
  if (!topics.some((t) => t.id === state.topik)) state.topik = '';
  if (!SORTS.some((o) => o.id === state.urut)) state.urut = '';
  const initial = pick(stories, state);

  return {
    title: 'Cerita dari Dapur',
    html: html`
      <section class="gd-hero" aria-labelledby="stories-title">
        <div class="wrap gd-hero-in">
          ${backLink(ctx, '/')}
          <div class="ab-hero-copy gd-copy">
            <h1 id="stories-title" class="ab-title" data-reveal="lines">Cerita dari <em class="accent">Dapur</em></h1>
            <p class="ab-lead" data-reveal="rise" data-delay="150">Penilaian tempat dalam seleksi kami, dan cerita tentang orang dan dapur di baliknya.</p>
          </div>
        </div>
      </section>

      <section class="wrap gd-results" aria-labelledby="results-title">
        <div class="gd-bar" data-controls>
          <form class="gd-search" role="search" aria-label="Cari cerita" data-form>
            <label for="q" class="visually-hidden">Cari cerita, juru masak, atau hidangan</label>
            ${icon('search', 'gd-search-icon')}
            <input id="q" name="q" type="search" class="gd-search-input" value="${state.q}" placeholder="Cari cerita, juru masak, atau hidangan" autocomplete="off" enterkeyhint="search" />
          </form>
          <div class="gd-right">
            <h2 id="results-title" class="visually-hidden" aria-live="polite" data-summary>${summary(initial.length)}</h2>
            <div class="gd-sort" data-sort>
              <button type="button" class="gd-chip gd-chip--icon${state.urut ? ' is-set' : ''}" aria-haspopup="true" aria-expanded="false" aria-controls="st-sort-menu" aria-label="Urutkan" data-sort-toggle>${icon('filter')}</button>
              <fieldset class="gd-sort-menu" id="st-sort-menu" hidden data-sort-menu>
                <legend class="visually-hidden">Urutkan</legend>
                ${SORTS.map((o) => html`<label class="gd-opt"><input type="radio" name="urut" value="${o.id}" ${o.id === state.urut ? 'checked' : ''} /><span>${o.label}</span></label>`)}
              </fieldset>
            </div>
            <div class="gd-pills-scroll">
              <fieldset class="gd-pills">
                <legend class="visually-hidden">Topik</legend>
                ${topics.map((o) => html`<label class="gd-pill"><input type="radio" name="topik" value="${o.id}" ${o.id === state.topik ? 'checked' : ''} /><span class="gd-chip">${o.label}</span></label>`)}
              </fieldset>
            </div>
          </div>
        </div>
        <div data-results>${resultsMarkup(initial, state, pillars)}</div>
      </section>`,

    mount(root) {
      const form = root.querySelector('[data-form]');
      const controls = root.querySelector('[data-controls]');
      const results = root.querySelector('[data-results]');
      const summaryEl = root.querySelector('[data-summary]');
      const input = root.querySelector('#q');
      let debounce;

      const read = () => ({
        q: input.value.trim(),
        topik: controls.querySelector('input[name="topik"]:checked')?.value || '',
        urut: controls.querySelector('input[name="urut"]:checked')?.value || '',
      });

      const run = () => {
        const s = read();
        setQuery(s);
        const list = pick(stories, s);
        results.innerHTML = resultsMarkup(list, s, pillars).toString();
        summaryEl.innerHTML = summary(list.length).toString();
        hydrate(results);
        announce(`${list.length} cerita ditemukan`);
      };

      form.addEventListener('submit', (e) => { e.preventDefault(); input.blur(); run(); });
      input.addEventListener('input', () => { clearTimeout(debounce); debounce = setTimeout(run, 260); });
      // Sort: an icon button that opens a short list of choices (as on Panduan).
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
        if (e.target.name !== 'q') run();
      });
      root.addEventListener('click', (e) => {
        if (!e.target.closest('[data-reset]')) return;
        input.value = '';
        controls.querySelector('input[name="topik"][value=""]').checked = true;
        run();
        input.focus();
      });
      return () => { clearTimeout(debounce); document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
    },
  };
}
