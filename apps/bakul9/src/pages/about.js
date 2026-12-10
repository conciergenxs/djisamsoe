import { html } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { img } from '../lib/image.js';
import { star } from '../components/graphics.js';
import { frame, decoCorner, decoCrest } from '../components/frame.js';
import { LEVELS, CRITERIA } from '../data/standards.js';

/* Cara kami menilai: an editorial note in three short paragraphs, not a
   numbered procedure (the brief names the section but gives no steps). */
const REVIEW = [
  { head: ['Sebagai', 'tamu'], body: 'Penilai Bakul 9 datang sebagai tamu biasa. Mereka memesan dari menu biasa, ikut mengantre, dan membayar sendiri.' },
  { head: ['Tiga', 'kunjungan'], body: 'Setiap tempat kami datangi tiga kali, pada hari dan jam yang berbeda. Di setiap kunjungan, penilai menulis catatan untuk 9 kriteria.' },
  { head: ['Diputuskan', 'bersama'], body: 'Dewan penilai membaca catatan itu bersama, lalu memberi tingkat dalam sidang. Seleksi diperbarui setiap tahun, jadi tempat bisa naik, turun, atau dilepas dari daftar.' },
];

/* The 9 criteria in the bakul's three places (the 2 + 3 + 4 above), in the
   brief's order: 4 in the taste, 3 on the table, 2 in the dining room. */
const CRIT_GROUPS = [
  { head: ['Di dalam', 'rasa'], ids: ['rasa', 'bumbu', 'keunikan', 'kesegaran'] },
  { head: ['Di atas', 'meja'], ids: ['tampilan', 'porsi', 'harga'] },
  { head: ['Di ruang', 'makan'], ids: ['pelayanan', 'kebersihan'] },
];

/* Criterion name with its last word in gold */
const critName = (c) => {
  const words = c.name.split(' ');
  const last = words.pop();
  return html`${words.length ? words.join(' ') + ' ' : ''}<em class="accent">${last}</em>`;
};

/* One leaf of the folding screen: an arched panel in a double gold rule,
   the group's count over a rising sun, then its criteria. */
const leaf = (g, k) => html`<section class="sk-leaf sk-leaf--${k}" aria-labelledby="sk-${g.ids[0]}">
  ${decoCorner(`sk-${k}-l`, 'sk-corner sk-corner--l')}${decoCorner(`sk-${k}-r`, 'sk-corner sk-corner--r')}
  <div class="sk-top" aria-hidden="true">
    <span class="sk-count">${g.ids.length}</span>
    ${decoCrest(`sk-${k}-c`, 'sk-sun')}
  </div>
  <h3 id="sk-${g.ids[0]}" class="sk-title">${g.head[0]} <em class="accent">${g.head[1]}</em></h3>
  <span class="sk-rule" aria-hidden="true"><i></i><b></b><i></i></span>
  <ol class="sk-list" role="list">
    ${g.ids.map((id) => CRITERIA.find((c) => c.id === id)).map((c) => html`<li class="sk-item">
      <span class="sk-num" aria-hidden="true">${c.n}</span>
      <h4 class="sk-name">${critName(c)}</h4>
      <p class="sk-text">${c.short}</p>
    </li>`)}
  </ol>
</section>`;

export async function render(ctx) {
  return {
    title: 'Tentang',
    html: html`
      <section class="ab-hero" aria-labelledby="about-title">
        <div class="wrap ab-hero-top">
          ${backLink(ctx, '/')}
          <div class="ab-hero-copy">
            <h1 id="about-title" class="ab-title" data-reveal="lines">Datang tanpa kabar,<br /><em class="accent">bayar sendiri</em></h1>
            <p class="ab-lead" data-reveal="rise" data-delay="200">Bakul 9 adalah lembaga penilai tempat makan di Indonesia. Kami menetapkan standarnya, lalu mendatangi setiap tempat tanpa janji temu.</p>
          </div>
        </div>
        <figure class="ab-band" data-reveal="unveil" data-delay="250">
          ${img('aboutHero', { alt: 'Nasi dalam bakul anyaman di tengah meja, dikelilingi ayam bakar, rendang, sayur, sambal, tempe, dan kerupuk', sizes: '100vw', eager: true })}
        </figure>
      </section>

      <section class="wrap arti" aria-labelledby="arti-title">
        ${frame({ id: 'fr-arti' })}
        <div class="arti-head" data-reveal="rise">
          <h2 id="arti-title" class="arti-statement">Di banyak rumah di Jawa, nasi datang ke meja dalam <em class="term">bakul</em>, lalu dibagi untuk <em>semua yang duduk.</em> Penilaian kami juga dibagi begitu: di ruang makan, di atas meja, dan di dalam rasa.</h2>
        </div>
        <ol class="arti-rings" role="list">
          ${[['2', 'Di ruang makan'], ['3', 'Di atas meja'], ['4', 'Di dalam rasa']].map(([n, where], i) => html`<li class="arti-ring" data-reveal="fade" data-delay="${150 + i * 150}">
            <span class="arti-n">${n}</span>
            <span class="arti-where">${where}</span>
          </li>`)}
        </ol>
        <div class="arti-sum" data-reveal="rise" data-delay="300">
          <p class="arti-eq" aria-label="2 tambah 3 tambah 4 sama dengan 9"><span>2</span><i>+</i><span>3</span><i>+</i><span>4</span><i>=</i><b>9</b></p>
          <p class="arti-close">9 kriteria di setiap kunjungan. Satu bakul <em>penuh.</em></p>
        </div>
      </section>

      <section class="tiers" aria-labelledby="levels-title">
        <div class="wrap">
          <div class="tiers-head">
            <h2 id="levels-title" class="tiers-title" data-reveal="lines">Tiga <em class="accent">tingkat</em></h2>
            <p class="tiers-copy" data-reveal="rise" data-delay="150">Setiap tempat dalam seleksi mendapat satu dari tiga tingkat. Makin tinggi tingkatnya, makin jauh perjalanan yang pantas ditempuh.</p>
          </div>
          <ol class="tiers-steps" role="list">
            ${LEVELS.map((l, i) => html`<li class="tier tier--${i + 1}" data-reveal="rise" data-delay="${i * 140}">
                <span class="tier-stars" role="img" aria-label="${l.stars} bintang">${Array.from({ length: l.stars }, () => star())}</span>
                <h3 class="tier-name">Layak <em class="accent">${l.name.replace('Layak ', '')}</em></h3>
                <p class="tier-line">${l.line}</p>
                <p class="tier-body">${l.body}</p>
              </li>`)}
          </ol>
        </div>
      </section>

      <section class="crit" id="kriteria" aria-labelledby="kriteria-title">
        <div class="wrap tiers-head">
          <h2 id="kriteria-title" class="tiers-title" data-reveal="lines">9 <em class="accent">kriteria</em></h2>
          <p class="tiers-copy" data-reveal="rise" data-delay="150">Kami mencatat tanpa angka. Rendang dan soto tidak bisa diukur dengan penggaris yang sama.</p>
        </div>
        <div class="wrap sk" data-reveal="fold">
          ${CRIT_GROUPS.map(leaf)}
        </div>
      </section>

      <section class="rev" id="proses" aria-labelledby="proses-title">
        <div class="rev-media media graded" data-reveal="fade">
          ${img('warungMalam', { alt: 'Warung sederhana pada malam hari, seorang tamu duduk sendiri di meja', sizes: '100vw', position: '30% 45%' })}
        </div>
        <div class="wrap rev-in">
          <div class="rev-head">
            <h2 id="proses-title" class="rev-title" data-reveal="lines">Cara kami <em class="accent">menilai</em></h2>
            <blockquote class="rev-quote" data-reveal="rise" data-delay="150"><p>Rasanya harus sama <em class="accent">setiap kali kami datang.</em></p></blockquote>
          </div>
          <div class="rev-card" data-reveal="rise" data-delay="250">
            ${decoCorner('rev-tl', 'rev-corner rev-corner--tl')}${decoCorner('rev-tr', 'rev-corner rev-corner--tr')}${decoCorner('rev-bl', 'rev-corner rev-corner--bl')}${decoCorner('rev-br', 'rev-corner rev-corner--br')}
            ${decoCrest('rev-c', 'rev-crest')}
            ${REVIEW.map((r) => html`<div class="rev-part">
              <h3 class="rev-part-head">${r.head[0]} <em class="accent">${r.head[1]}</em></h3>
              <p class="rev-part-body">${r.body}</p>
            </div>`)}
          </div>
        </div>
      </section>`,
  };
}
