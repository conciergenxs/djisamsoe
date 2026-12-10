import { html } from '../lib/dom.js';
import { mark } from './brand.js';
import { photo, channelName, typeLabel } from '../lib/format.js';
import { TOPICS, MOODS } from '../data/awave.js';

export const ICON = {
  play: html`<svg class="i-play" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>`,
  pause: html`<svg class="i-pause" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/></svg>`,
  arrow: html`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mic: html`<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  list: html`<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h7M17 14v6.5M17 14l4-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  prev: html`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 5v14M19 5 9 12l10 7z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  next: html`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M18 5v14M5 5l10 7-10 7z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
};

/**
 * A play/pause control bound to an item. The player keeps every
 * [data-play] in sync (aria-pressed, label, icon).
 */
export const playBtn = (item, { cls = 'pb', label = null, track = null, text = '' } = {}) => {
  const name = label || item.title;
  return html`<button type="button" class="${cls}" data-play="${item.id}" ${track != null ? html`data-track="${track}"` : ''} aria-pressed="false" data-label="${name}" aria-label="Putar ${name}">${ICON.play}${ICON.pause}${text ? html`<span class="pb-text" data-on="Pause" data-off="${text}">${text}</span>` : ''}</button>`;
};

/** The guest star, as a tag like the facts beside it: "ft. Wregas Bhanuteja". */
export const ftTag = (name) => (name ? html`<li class="ft" aria-label="Bintang tamu: ${name}"><span class="ft-x" aria-hidden="true">ft.</span>${name}</li>` : '');

/** Over a hero's headline: the channel's wordmark (white, red A), the guest star if any, and the length, as tags. */
export const heroMeta = (c, secs, guest) => html`<ul class="hm"><li class="hm-ch">${mark(c, 'white', 'mk')}</li>${ftTag(guest)}<li>${Math.round(secs / 60)} menit</li></ul>`;

export const typeTag = (item) => html`<span class="tag${item.kind === 'episode' ? ' tag--pod' : ''}">${item.kind === 'episode' ? ICON.mic : ICON.list}${typeLabel(item)}</span>`;

/** Numbered row from the landing's "New on A Wave" list; also used for earlier episodes. */
export const row = (item, i, { showChannel = true } = {}) => html`
  <li class="row" data-item="${item.id}">
    <span class="row-n">${String(i + 1).padStart(2, '0')}</span>
    <span class="row-th"><img src="${photo(item.photo, 200, 200)}" alt="" loading="lazy" width="96" height="96" /></span>
    <h3 class="row-t">${item.title}</h3>
    <span class="row-type">${typeTag(item)}</span>
    ${showChannel ? html`<a class="row-ch" href="/${item.channelId}${item.kind === 'playlist' ? '?tab=playlists' : ''}">${channelName(item.channelId)}</a>` : html`<span class="row-ch">${item.topic ? TOPICS[item.topic] : item.kind === 'playlist' ? MOODS[item.mood] : ''}</span>`}
    <ul class="nc-tags row-m">${(item.kind === 'episode' ? [`Episode ${item.no}`] : [`${item.tracks.length} lagu`]).concat(`${Math.round(item.duration / 60)} menit`).map((f) => html`<li>${f}</li>`)}</ul>
    ${playBtn(item)}
  </li>`;

/** Equalizer bars that move while something plays. */
export const eq = (n = 14) => html`<span class="eq" aria-hidden="true">${Array.from({ length: n }, (_, i) => html`<i style="--h:${(10 + Math.abs(Math.sin(i * 1.9)) * 30).toFixed(0)}px;--d:${(0.5 + (i % 5) * 0.13).toFixed(2)}s"></i>`)}</span>`;

/** The tick ruler drawn along a photo's top edge, echoing the hero dial. */
export const ruler = (n = 100) => html`<span class="ruler" aria-hidden="true">${Array.from({ length: n }, (_, i) => html`<i class="${i % 10 === 0 ? 'l' : i % 5 === 0 ? 'm' : ''}"></i>`)}</span>`;
