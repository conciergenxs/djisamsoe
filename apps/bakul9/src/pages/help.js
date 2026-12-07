import { html } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { icon } from '../components/graphics.js';
import { FAQ } from '../data/help.js';

export async function render(ctx) {
  return {
    title: 'FAQ & Bantuan',
    html: html`
      <section class="page-head page-head--back wrap" aria-labelledby="help-title">
        <div class="page-back">${backLink(ctx, '/')}</div>
        <h1 id="help-title" class="t-h1" data-reveal="lines">FAQ & Bantuan</h1>
        <p class="t-lead t-muted" data-reveal="rise" data-delay="150">Jawaban untuk pertanyaan tentang penilaian, akun, poin, penukaran, pengiriman, dan event pass.</p>
      </section>
      <div class="wrap doc">
        <nav class="doc-nav" aria-label="Topik bantuan">
          <ul role="list">${FAQ.map((g) => html`<li><a href="#${g.id}">${g.name}</a></li>`)}</ul>
        </nav>
        <div class="doc-body">
          ${FAQ.map((g) => html`<section class="faq-group" id="${g.id}" aria-labelledby="h-${g.id}">
            <h2 id="h-${g.id}" class="t-h3">${g.name}</h2>
            ${g.items.map((it) => html`<details class="faq">
              <summary><span class="faq-q">${it.q}</span>${icon('plus', 'faq-icon')}</summary>
              <div class="faq-a">
                <p class="t-body">${it.a}</p>
              </div>
            </details>`)}
          </section>`)}
        </div>
      </div>`,
  };
}
