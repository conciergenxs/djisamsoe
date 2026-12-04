import { html } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { mediaKeys, mediaCredit } from '../lib/image.js';
import { TERMS } from '../data/help.js';

export async function render(ctx) {
  const credits = mediaKeys().map((k) => mediaCredit(k));
  return {
    title: 'Ketentuan & Privasi',
    html: html`
      <section class="page-head page-head--back wrap" aria-labelledby="terms-title">
        <div class="page-back">${backLink(ctx, '/')}</div>
        <h1 id="terms-title" class="t-h1" data-reveal="lines">Ketentuan & Privasi</h1>
        <p class="t-lead t-muted" data-reveal="rise" data-delay="150">Syarat program, ketentuan penukaran, kebijakan privasi, dan pedoman komunitas.</p>
      </section>
      <div class="wrap doc">
        <nav class="doc-nav" aria-label="Bagian ketentuan">
          <ul role="list">
            ${TERMS.map((t) => html`<li><a href="#${t.id}">${t.name}</a></li>`)}
            <li><a href="#kredit-foto">Kredit foto</a></li>
          </ul>
        </nav>
        <div class="doc-body">
          ${TERMS.map((t) => html`<section class="doc-section" id="${t.id}" aria-labelledby="h-${t.id}">
            <h2 id="h-${t.id}" class="t-h3">${t.name}</h2>
            ${t.body.map((p) => html`<p class="t-body">${p}</p>`)}
          </section>`)}
          <section class="doc-section" id="kredit-foto" aria-labelledby="h-kredit">
            <h2 id="h-kredit" class="t-h3">Kredit foto</h2>
            <p class="t-body">Foto berasal dari Unsplash dan dipakai di bawah Lisensi Unsplash.</p>
            <ol class="credits" role="list">${credits.map((u, i) => html`<li><a href="${u}" target="_blank" rel="noopener" class="u-underline">Foto ${i + 1}</a></li>`)}</ol>
          </section>
        </div>
      </div>`,
  };
}
