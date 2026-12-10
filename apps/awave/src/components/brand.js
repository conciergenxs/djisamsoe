import { html } from '../lib/dom.js';

/**
 * A Wave's marks: the A-Wave sticker, its die-cut icon for the nav, and
 * each channel's wordmark (cropped tight in public/brand/). A wordmark
 * comes in ink, for paper, and white with the red A kept, for pictures.
 */

const B = '/brand/';

export const awaveIcon = (cls = 'aw-ic', alt = '') => html`<img class="${cls}" src="${B}awave.webp" alt="${alt}" width="480" height="253" />`;

/** A channel's wordmark. alt carries the name, so it reads as text. */
export const mark = (c, tone = 'ink', cls = 'mk', alt = c.name) =>
  html`<img class="${cls}" src="${B}${c.logo.src}-${tone}.png" alt="${alt}" width="${c.logo.w}" height="${c.logo.h}" />`;

/** The stamp on a hero: the channel's wordmark on a white label. */
export const heroStamp = (c, tag = 'p') => html`<${tag} class="bn-k">${mark(c, 'ink', 'mk')}</${tag}>`;
