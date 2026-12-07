import { html } from '../lib/dom.js';

export const render = () => ({
  title: 'Sinyal hilang',
  html: html`
  <section class="nf">
    <p class="mark mark--nf" aria-hidden="true">404</p>
    <h1 class="h2">Sinyal <em>hilang</em></h1>
    <p>Frekuensi ini kosong. Balik ke A Wave dan pilih channel lain.</p>
    <a class="btn" href="/">Ke A Wave</a>
  </section>`,
});
