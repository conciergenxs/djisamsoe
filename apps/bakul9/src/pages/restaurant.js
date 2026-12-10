import { scrollToEl } from '../lib/smooth-scroll.js';
import { html, announce } from '../lib/dom.js';
import { backLink } from '../components/back.js';
import { img } from '../lib/image.js';
import { rupiah, longDate } from '../lib/format.js';
import { icon, rating } from '../components/graphics.js';
import { frame } from '../components/frame.js';
import { mountDeck } from '../components/deck.js';
import { mountRise } from '../components/rise.js';
import { saveButton, placeCard, priceMark } from '../components/ui.js';
import { criteriaNotes } from '../components/criteria.js';
import { COLLECTIONS } from '../data/standards.js';
import { visited, today } from '../store/visited.js';
import { getRestaurant, searchRestaurants } from '../services/api.js';
import * as notFound from './not-found.js';

/* Restaurant profile, in the home and Panduan style:
   hero (name, level, the facts that decide a visit)
   → assessor's note (level, save / share / private note, one headline,
   one paragraph) → gallery → menu → location (map) → the 9 criteria →
   who it suits → more places.
   Each fact appears once. */

/* A private note: the reader's own reminder about a place (what to order
   next time, when to come, who to bring). Only they read it; it can be
   changed or removed. Kept in this browser, one note per place. */
// Menu prints borrow the homepage compositions: headline top-right, bottom-right, top-centre.
const DISH_LAYOUT = ['tr', 'br', 'tc'];

// The verdict with its key phrase in gold.
const gildVerdict = (r) => {
  const k = r.verdictEm ? r.verdict.indexOf(r.verdictEm) : -1;
  if (k < 0) return r.verdict;
  return html`${r.verdict.slice(0, k)}<em class="accent">${r.verdictEm}</em>${r.verdict.slice(k + r.verdictEm.length)}`;
};

// Who it suits: each moment as a print with the homepage pillar photograph.
const FIT_IMAGE = { keluarga: 'pilarKeluarga', berdua: 'pilarBerdua', sendiri: 'pilarSendiri' };

const NOTES_KEY = 'bakul9:notes';
const NOTE_MAX = 500;
const readNotes = () => {
  try { return JSON.parse(localStorage.getItem(NOTES_KEY)) || {}; } catch { return {}; }
};
const writeNote = (slug, text) => {
  const all = readNotes();
  if (text) all[slug] = { text, at: Date.now() }; else delete all[slug];
  try { localStorage.setItem(NOTES_KEY, JSON.stringify(all)); } catch { /* storage full or blocked */ }
};
const noteLabel = (has) => (has ? 'Catatan saya' : 'Tulis catatan');

/* Visited, as in the Michelin Guide: one tap marks the place as visited
   today; tapped again it opens the visit date to change it or take the mark
   off. The date shows under the actions and in the Dikunjungi list. */
const visitLabel = (on) => (on ? 'Dikunjungi' : 'Pernah ke sini');
const sentOn = (at) => {
  const d = new Date(at);
  return longDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
};

/* First word in gold, as on the home cover. */
const goldName = (name) => {
  const [first, ...rest] = name.split(' ');
  return html`<em class="accent">${first}</em>${rest.length ? ' ' + rest.join(' ') : ''}`;
};

export async function render(ctx) {
  const r = await getRestaurant(ctx.params.slug);
  if (!r) return notFound.render(ctx);
  const all = await searchRestaurants({});
  // Four more places, starting after this one so every profile shows a different set.
  const i = all.findIndex((x) => x.slug === r.slug);
  const more = [...all.slice(i + 1), ...all.slice(0, i)].slice(0, 4);
  const suits = COLLECTIONS.filter((c) => r.occasions[c.id]);
  // Gallery after the review: the place's own photos; with only one, the
  // hero joins so the reel always has a next photo waiting.
  const own = r.gallery || [];
  const gallery = own.length > 1 ? own : [...own, { key: r.hero, alt: r.heroAlt, position: r.heroPosition }];

  return {
    title: r.name,
    theme: 'over-hero',
    html: html`
      <article class="rp" aria-labelledby="place-title">
        <div class="rp-stage">
        <header class="rp-hero p-hero" data-rp-hero>
          <div class="p-hero-media">
            <div class="media graded" style="view-transition-name: place-media">${img(r.hero, { alt: r.heroAlt, sizes: '100vw', eager: true, position: r.heroPosition })}</div>
          </div>
          <div class="rp-shade" aria-hidden="true"></div>
          <div class="wrap rp-top">
            ${backLink(ctx, '/panduan')}
          </div>
          <div class="wrap rp-hero-in">
            <p class="rp-level" data-reveal="fade">${rating(r.stars, 'rp-stars')}</p>
            <h1 id="place-title" class="rp-title" data-reveal="lines" data-delay="80">${goldName(r.name)}</h1>
            <div class="rp-facts-row" data-reveal="rise" data-delay="160">
              <dl class="rp-facts">
                <div><dt>Lokasi</dt><dd>${r.area}, ${r.city}</dd></div>
                <div><dt>Masakan</dt><dd>${r.cuisine}</dd></div>
                <div><dt>Harga per orang</dt><dd>${priceMark(r.price)} ${rupiah(r.price[0])} <span class="nw">sampai ${rupiah(r.price[1])}</span></dd></div>
                <div><dt>Jam buka</dt><dd>${r.hours}</dd></div>
              </dl>
            </div>
          </div>
        </header>

        <section class="rp-ed" aria-labelledby="review-title">
          <div class="rp-ed-stage">
          ${frame({ id: 'fr-rp' })}
          <div class="wrap rp-ed-in">
            <p class="rp-ed-level" data-reveal="fade">${rating(r.stars, 'rp-ed-stars')}</p>
            <div class="rp-ed-acts" data-reveal="rise">
              ${saveButton(r)}
              <button type="button" class="rp-act" data-visit aria-pressed="false">${icon('visited')}<span data-visit-label>${visitLabel(false)}</span></button>
              <button type="button" class="rp-act" data-map>${icon('pin')}<span>Lihat lokasi</span></button>
              <button type="button" class="rp-act" data-share>${icon('share')}<span data-share-label>Bagikan</span></button>
              <button type="button" class="rp-act" data-note-open aria-haspopup="dialog">${icon('pencil')}<span data-note-label>Tulis catatan</span></button>
            </div>
            <p class="rp-visit" data-visit-line hidden>${icon('check')}<span>Kamu ke sini pada <span data-visit-date></span>.</span> <span class="rp-visit-acts"><button type="button" class="rp-visit-edit" data-visit-edit aria-haspopup="dialog">Ubah tanggal</button><button type="button" class="rp-visit-edit" data-open-saved="visited" aria-haspopup="dialog">Lihat daftar</button></span></p>
            <h2 id="review-title" class="rp-ed-title" data-reveal="fade">Catatan <em class="accent">penilai</em></h2>
            <p class="rp-ed-head" data-reveal="rise"><span class="rp-ed-q" aria-hidden="true">&ldquo;</span>${gildVerdict(r)}<span class="rp-ed-q" aria-hidden="true">&rdquo;</span></p>
            <p class="rp-ed-body" data-reveal="rise">${r.note} ${r.review.rasa} ${r.review.suasana}</p>
          </div>
          </div>
          <dialog data-lenis-prevent class="note-dlg" aria-labelledby="note-title" data-note-dialog>
            <form method="dialog" class="note-in" data-note-form>
              <button type="button" class="tool note-close" data-note-close aria-label="Tutup">${icon('close')}</button>
              <h2 id="note-title" class="note-title">Catatan <em class="accent">pribadi</em></h2>
              <p class="note-lead">Simpan hal yang ingin kamu ingat tentang ${r.name}: menu untuk kunjungan berikutnya, jam yang pas, atau dengan siapa datang.</p>
              <p class="note-private">${icon('lock')}Hanya kamu yang bisa membaca catatan ini.</p>
              <label class="visually-hidden" for="note-text">Catatan pribadi tentang ${r.name}</label>
              <textarea id="note-text" name="note" rows="5" maxlength="${NOTE_MAX}" placeholder="Contoh: lain kali coba ${(r.menu[1] || r.menu[0]).name.toLowerCase()}." data-note-text></textarea>
              <p class="note-last" data-note-last hidden></p>
              <div class="note-foot">
                <span class="note-count" data-note-count aria-live="polite">0 / ${NOTE_MAX}</span>
                <button type="button" class="note-del" data-note-del hidden>Hapus</button>
                <button type="submit" class="btn btn-gold note-save">Simpan catatan</button>
              </div>
            </form>
          </dialog>
          <dialog data-lenis-prevent class="note-dlg" aria-labelledby="visit-title" data-visit-dialog>
            <form method="dialog" class="note-in" data-visit-form>
              <button type="button" class="tool note-close" data-dlg-close aria-label="Tutup">${icon('close')}</button>
              <h2 id="visit-title" class="note-title">Tanggal <em class="accent">kunjungan</em></h2>
              <p class="note-lead">Kapan kamu makan di ${r.name}? Tanggal ini tercatat di daftar Dikunjungi, bersama tempat lain yang sudah kamu datangi.</p>
              <label class="visit-field">
                <span class="visit-field-label">Tanggal kunjungan</span>
                <input type="date" name="date" required max="${today()}" data-visit-input />
              </label>
              <div class="note-foot visit-foot">
                <button type="button" class="note-del" data-visit-del>Hapus tanda</button>
                <button type="submit" class="btn btn-gold note-save">Simpan tanggal</button>
              </div>
            </form>
          </dialog>
        </section>
        </div>

        ${gallery.length > 1 ? html`<section class="rp-gal" aria-label="Foto ${r.name}" aria-roledescription="carousel" data-gal>
          <div class="rp-gal-track" data-track>
            ${galSlide(gallery[gallery.length - 1], true)}
            ${gallery.map((g, k) => galSlide(g, false, k, gallery.length))}
            ${galSlide(gallery[0], true)}
          </div>
          <button type="button" class="rp-gal-btn rp-gal-btn--prev" data-gal-prev aria-label="Foto sebelumnya">${icon('chevronLeft')}</button>
          <button type="button" class="rp-gal-btn rp-gal-btn--next" data-gal-next aria-label="Foto berikutnya">${icon('chevronLeft')}</button>
        </section>` : ''}

        <section class="rp-block rp-dish" aria-labelledby="menu-title">
          <div class="wrap rp-dish-head">
            <h2 id="menu-title" class="rp-h2" data-reveal="lines">Rekomendasi <em class="accent">menu</em></h2>
          </div>
          <ul class="deck" data-reveal="deal" data-deck role="list" aria-label="Rekomendasi menu">
            ${r.menu.map((m, k) => {
              const words = m.name.split(' ');
              const head = words.length > 1 ? html`${words.slice(0, -1).join(' ')} <em class="poster-em">${words[words.length - 1]}</em>` : m.name;
              return html`<li class="poster poster--${DISH_LAYOUT[k % 3]}" style="--k:${k}">
                <article class="poster-link" tabindex="0" aria-label="${m.name}, ${rupiah(m.price)}. ${m.why}">
                  <span class="poster-media media">${img(m.image, { alt: '', sizes: '(min-width: 760px) 26vw, 78vw' })}</span>
                  <span class="poster-shade" aria-hidden="true"></span>
                  <span class="poster-glare" aria-hidden="true"></span>
                  <h3 class="poster-head">${head}</h3>
                  <span class="dish-foot" aria-hidden="true">
                    <span class="dish-price">${rupiah(m.price)}</span>
                    <span class="dish-why">${m.why}</span>
                  </span>
                </article>
              </li>`;
            })}
          </ul>
        </section>

        <section class="rp-block rp-loc" id="lokasi" aria-labelledby="loc-title">
          <div class="wrap rp-dish-head">
            <h2 id="loc-title" class="rp-h2" data-reveal="lines">Lokasi <em class="accent">tempat</em></h2>
          </div>
          <div class="wrap">
            <div class="loc" data-reveal="rise">
              <iframe class="loc-map" src="https://www.google.com/maps?q=${encodeURIComponent(`${r.area}, ${r.city}`)}&z=14&output=embed" title="Peta ${r.area}, ${r.city}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              <div class="loc-card">
                <p class="loc-name">${r.name}</p>
                <p class="loc-place">${icon('pin')}${r.area}, ${r.city}</p>
                <a class="btn-gold loc-go" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${r.area}, ${r.city}`)}" target="_blank" rel="noopener" data-external>Petunjuk arah</a>
              </div>
            </div>
          </div>
        </section>

        ${r.criteria ? html`<section class="rp-block rp-crit" aria-labelledby="crit-title">
          <div class="wrap rp-dish-head">
            <h2 id="crit-title" class="rp-h2" data-reveal="lines">Catatan <em class="accent">9 kriteria</em></h2>
          </div>
          <div class="wrap">${criteriaNotes(r)}</div>
        </section>` : ''}

        ${suits.length ? html`<section class="rp-block rp-fit" aria-labelledby="suits-title">
          <div class="wrap rp-dish-head">
            <h2 id="suits-title" class="rp-h2" data-reveal="lines">Cocok <em class="accent">untuk</em></h2>
          </div>
          <ul class="wrap fits" role="list" style="--n:${suits.length}">
            ${suits.map((c, k) => {
              return html`<li class="fit" data-reveal="rise" data-delay="${k * 120}">
                <a href="/panduan?momen=${c.id}" class="fit-link">
                  <span class="fit-media media graded">${img(FIT_IMAGE[c.id], { alt: '', sizes: '(min-width: 760px) 32rem, 92vw', position: '50% 40%' })}</span>
                  <span class="fit-shade" aria-hidden="true"></span>
                  <span class="fit-name">${c.name}</span>
                </a>
              </li>`;
            })}
          </ul>
        </section>` : ''}

        <section class="rp-more" aria-labelledby="more-title">
          <div class="wrap">
            <div class="rp-more-head">
              <h2 id="more-title" class="rp-h2" data-reveal="lines">Tempat <em class="accent">lainnya</em></h2>
            </div>
            <div class="pc-grid pc-grid--rail">${more.map((x, k) => placeCard(x, { index: k }))}</div>
            <div class="rp-more-foot" data-reveal="rise"><a href="/panduan" class="btn-gold">Lihat semua tempat ${icon('arrow')}</a></div>
          </div>
          ${frame({ id: 'fr-rp-close', className: 'frame--foot' })}
        </section>
      </article>`,
    mount: (root) => {
      // Same hero exit as the home page: the photo stays pinned while the
      // review rises over it in slats, and the hero copy lifts line by line.
      // The copy here is one tight stack, so every line lifts the same
      // distance and only the lag differs: the top line leads on the way up,
      // the bottom line on the way back, so the lines part a little and
      // never run into each other.
      const rise = mountRise(root.querySelector('[data-rp-hero]'), root.querySelector('.rp-ed'), [
        { prop: '--lift-back', depth: 0.5, ease: 0.12 },
        { prop: '--lift-level', depth: 0.8, ease: 0.12, easeBack: 0.065 },
        { prop: '--lift-title', depth: 0.8, ease: 0.09, easeBack: 0.09 },
        { prop: '--lift-facts', depth: 0.8, ease: 0.065, easeBack: 0.12 },
      ]);
      const stops = [rise, mountActions(root, r), mountGallery(root), mountDeck(root)];
      return () => stops.forEach((f) => f && f());
    },
  };
}

function mountActions(root, r) {
  const dlg = root.querySelector('[data-note-dialog]');
  const text = root.querySelector('[data-note-text]');
  const count = root.querySelector('[data-note-count]');
  const last = root.querySelector('[data-note-last]');
  const openBtn = root.querySelector('[data-note-open]');
  const shareLabel = root.querySelector('[data-share-label]');
  const visitBtn = root.querySelector('[data-visit]');
  const visitDlg = root.querySelector('[data-visit-dialog]');
  const visitInput = root.querySelector('[data-visit-input]');
  const visitLine = root.querySelector('[data-visit-line]');
  const sync = () => {
    const has = Boolean(readNotes()[r.slug]);
    root.querySelector('[data-note-label]').textContent = noteLabel(has);
    openBtn.classList.toggle('is-on', has);
  };
  const syncVisit = () => {
    const on = visited.has(r.slug);
    visitBtn.setAttribute('aria-pressed', String(on));
    visitBtn.classList.toggle('is-on', on);
    // Once marked, the button opens the date: say so to screen readers.
    if (on) visitBtn.setAttribute('aria-haspopup', 'dialog'); else visitBtn.removeAttribute('aria-haspopup');
    root.querySelector('[data-visit-label]').textContent = visitLabel(on);
    visitLine.hidden = !on;
    if (on) root.querySelector('[data-visit-date]').textContent = longDate(visited.date(r.slug));
  };
  const counter = () => { count.textContent = `${text.value.length} / ${NOTE_MAX}`; };
  const del = root.querySelector('[data-note-del]');

  // Both dialogs open and close the same way; focus returns to what opened them.
  let opener = null;
  const show = (d, from) => {
    opener = from;
    d.showModal();
    document.documentElement.classList.add('has-dialog');
    requestAnimationFrame(() => d.classList.add('is-open'));
  };
  const hide = (d) => {
    if (!d.open) return;
    d.classList.remove('is-open');
    document.documentElement.classList.remove('has-dialog');
    d.close();
    (opener && opener.isConnected ? opener : visitBtn).focus();
  };

  const open = () => {
    const prev = readNotes()[r.slug];
    text.value = prev?.text || '';
    last.hidden = !prev;
    del.hidden = !prev;
    if (prev) last.textContent = `Terakhir diubah ${sentOn(prev.at)}.`;
    counter(); sync();
    show(dlg, openBtn);
    text.focus();
  };
  const close = () => hide(dlg);

  const openVisit = (from) => {
    visitInput.max = today();
    visitInput.value = visited.date(r.slug) || today();
    show(visitDlg, from);
    visitInput.focus();
  };
  const toggleVisit = () => {
    if (visited.has(r.slug)) { openVisit(visitBtn); return; }
    visited.set(r.slug);
    announce(`${r.name} ditandai sudah dikunjungi`);
  };

  const share = async () => {
    const data = { title: `${r.name} di Bakul 9`, text: r.verdict, url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* closed by the user */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(location.href);
      shareLabel.textContent = 'Tautan disalin';
      shareLabel.parentElement.classList.add('is-on');   // the icon-only phone button shows it in gold
      announce('Tautan disalin');
      setTimeout(() => { shareLabel.textContent = 'Bagikan'; shareLabel.parentElement.classList.remove('is-on'); }, 2200);
    } catch { announce('Tautan tidak bisa disalin'); }
  };

  const onClick = (e) => {
    if (e.target.closest('[data-note-open]')) open();
    if (e.target.closest('[data-visit]')) toggleVisit();
    if (e.target.closest('[data-visit-edit]')) openVisit(e.target.closest('[data-visit-edit]'));
    if (e.target.closest('[data-share]')) share();
    if (e.target.closest('[data-map]')) scrollToEl(root.querySelector('#lokasi'));
  };
  root.addEventListener('click', onClick);
  text.addEventListener('input', counter);
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-note-close]')) close();
  });
  visitDlg.addEventListener('cancel', (e) => { e.preventDefault(); hide(visitDlg); });
  visitDlg.addEventListener('click', (e) => {
    if (e.target === visitDlg || e.target.closest('[data-dlg-close]')) hide(visitDlg);
  });
  root.querySelector('[data-note-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    // An emptied note is the same as removing it.
    const msg = text.value.trim();
    writeNote(r.slug, msg);
    sync(); close();
    announce(msg ? 'Catatan disimpan' : 'Catatan dihapus');
  });
  del.addEventListener('click', () => {
    writeNote(r.slug, '');
    sync(); close();
    announce('Catatan dihapus');
  });
  root.querySelector('[data-visit-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!visitInput.value) return;
    visited.set(r.slug, visitInput.value);
    hide(visitDlg);
    announce(`Tanggal kunjungan disimpan: ${longDate(visited.date(r.slug))}`);
  });
  root.querySelector('[data-visit-del]').addEventListener('click', () => {
    visited.remove(r.slug);
    opener = visitBtn;   // the date line it may have come from is now hidden
    hide(visitDlg);
    announce(`Tanda dikunjungi untuk ${r.name} dihapus`);
  });
  // The drawer can take the mark off too, and another tab can change it.
  const unsub = visited.subscribe(syncVisit);
  sync(); syncVisit();
  return () => {
    unsub();
    root.removeEventListener('click', onClick);
    [dlg, visitDlg].forEach((d) => { if (d.open) { d.close(); document.documentElement.classList.remove('has-dialog'); } });
  };
}

/* ---- Gallery reel -------------------------------------------------------
   One wide photo with the next one waiting at the right edge, moved by two
   chevrons on the photo. A copy of the last photo sits before the first and
   a copy of the first after the last, so it loops without a jump. */
const galSlide = (g, clone, k, n) => html`<figure class="rp-gal-slide" data-slide ${clone ? html`aria-hidden="true" data-clone` : html`role="group" aria-roledescription="slide" aria-label="${k + 1} dari ${n}"`}>
  <div class="media graded">${img(g.key, { alt: clone ? '' : g.alt, sizes: '(min-width: 900px) 76vw, 88vw', position: g.position })}</div>
</figure>`;

function mountGallery(root) {
  const gal = root.querySelector('[data-gal]');
  if (!gal) return null;
  const track = gal.querySelector('[data-track]');
  const slides = [...track.querySelectorAll('[data-slide]')];
  const n = slides.length - 2;
  let i = 1; let busy = false;

  const place = (animate) => {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translate3d(${slides[0].offsetLeft - slides[i].offsetLeft}px,0,0)`;
    if (!animate) { void track.offsetWidth; track.style.transition = ''; }
    slides.forEach((s, k) => s.classList.toggle('is-on', k === i));
  };
  const go = (step) => {
    if (busy) return;
    i += step; busy = true; place(true);
    const settle = () => {
      busy = false;
      if (i === n + 1) { i = 1; place(false); }
      if (i === 0) { i = n; place(false); }
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) settle();
    else track.addEventListener('transitionend', settle, { once: true });
  };
  const onClick = (e) => {
    if (e.target.closest('[data-gal-prev]')) go(-1);
    else if (e.target.closest('[data-gal-next]')) go(1);
    else if (e.target.closest('[data-slide]') && slides.indexOf(e.target.closest('[data-slide]')) === i + 1) go(1);
  };
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  const onResize = () => place(false);
  gal.addEventListener('click', onClick);
  gal.addEventListener('keydown', onKey);
  addEventListener('resize', onResize);
  place(false);
  return () => { gal.removeEventListener('click', onClick); gal.removeEventListener('keydown', onKey); removeEventListener('resize', onResize); };
}
