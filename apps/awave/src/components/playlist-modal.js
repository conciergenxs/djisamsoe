import { html, $, prefersReducedMotion } from '../lib/dom.js';
import { photo, clock } from '../lib/format.js';
import { playBtn } from './ui.js';
import { vinyl } from './media.js';

/**
 * A playlist, opened (like a music app): the cover and the facts on the
 * left, the songs with their own album covers on the right. Play the whole
 * playlist or any song. Opened from a playlist card on a channel page and
 * from the music bar, on any page.
 */

const facts = (list, cls = '') => html`<ul class="nc-tags ${cls}">${list.map((f) => html`<li>${f}</li>`)}</ul>`;
const art = (id, px) => `https://cdn-images.dzcdn.net/images/cover/${id}/${px}x${px}-000000-80-0-0.jpg`;
export const plFacts = (p) => [`${p.tracks.length} lagu`, `${Math.round(p.duration / 60)} menit`];

const songs = (p) => html`
  <ol class="tl">${p.tracks.map((t, i) => html`
    <li class="tl-r" data-track-row="${p.id}:${i}">
      <span class="tl-n">${String(i + 1).padStart(2, '0')}</span>
      <img class="tl-art" src="${art(t.art, 112)}" alt="" loading="lazy" width="48" height="48" />
      <span class="tl-t"><b>${t.title}</b><span>${t.artist}</span></span>
      <span class="tl-d">${clock(t.duration)}</span>
      ${playBtn(p, { cls: 'pb pb--sm', track: i, label: `${t.title} oleh ${t.artist}` })}
    </li>`)}</ol>`;

const plModal = (p) => html`
  <dialog class="plm" aria-labelledby="plm-t">
    <div class="plm-bg" aria-hidden="true"><img src="${photo(p.photo, 900, 900)}" alt="" /></div>
    <button class="plm-x" type="button" aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="plm-in">
      <div class="plm-side">
        ${vinyl(p)}
        ${facts(plFacts(p), 'plm-tags')}
        <h2 id="plm-t" class="plm-t">${p.title}</h2>
        <p class="plm-o">${p.occasion}</p>
        ${playBtn(p, { cls: 'btn btn--w', text: 'Play playlist' })}
      </div>
      <div class="plm-list">${songs(p)}</div>
    </div>
  </dialog>`;

let current = null; // the close function of the one that is open

/* Opens a playlist in a modal dialog, closed by its button, Esc or a click
   outside. The page underneath stays put while it's open. Returns the close
   function. */
export const openPlaylist = (p, opener = document.activeElement) => {
  if (!p?.tracks) return null;
  current?.(true);
  const tmp = document.createElement('div');
  tmp.innerHTML = plModal(p).toString();
  const dlg = tmp.firstElementChild;
  document.body.append(dlg);
  document.documentElement.classList.add('has-modal');
  dlg.showModal();
  document.dispatchEvent(new CustomEvent('awave:sync'));
  // The song on, brought into view if it's further down the list.
  $('.tl-r.is-current', dlg)?.scrollIntoView({ block: 'nearest' });
  let done = false;
  const close = (now = false) => {
    if (done) return;
    done = true;
    if (current === close) current = null;
    const end = () => {
      dlg.close();
      dlg.remove();
      if (!current) document.documentElement.classList.remove('has-modal');
      if (!now) opener?.focus?.({ preventScroll: true });
    };
    if (now || prefersReducedMotion()) { end(); return; }
    dlg.classList.add('is-closing');
    setTimeout(end, 240);
  };
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('.plm-x')) { close(); return; }
    // A song row plays its song wherever it is clicked.
    const r = e.target.closest('.tl-r');
    if (r && !e.target.closest('a, button')) $('.pb', r)?.click();
  });
  current = close;
  return close;
};
