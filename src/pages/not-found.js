import { html } from '../lib/dom.js';
import { emblem, icon } from '../components/graphics.js';

export async function render() {
  return {
    title: 'Halaman tidak ditemukan',
    html: html`
      <section class="wrap not-found" aria-labelledby="nf-title">
        ${emblem({ className: 'nf-emblem' })}
        <h1 id="nf-title" class="t-h1">Halaman ini tidak ada dalam daftar.</h1>
        <p class="t-lead t-muted">Alamatnya mungkin berubah, atau tempat ini sudah dilepas dari seleksi.</p>
        <div class="nf-actions">
          <a href="/panduan" class="btn btn--solid">Buka Panduan ${icon('arrow')}</a>
          <a href="/" class="link">Kembali ke beranda</a>
        </div>
      </section>`,
  };
}
