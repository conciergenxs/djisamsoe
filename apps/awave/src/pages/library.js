import { html } from '../lib/dom.js';
import { EPISODES, PLAYLISTS, NEW_PODCASTS, NEW_PLAYLISTS } from '../data/awave.js';
import { podCard, plCard, mountMediaCards } from '../components/media.js';
import { initReveal } from '../lib/motion.js';

/**
 * /podcast and /playlist: every podcast episode or playlist from the three
 * channels, newest first, in the same cards as New on A Wave.
 */
export const render = (ctx) => {
  const pod = ctx.path.replace(/\/$/, '') === '/podcast';
  const name = pod ? 'Podcast' : 'Playlist';
  const fresh = pod ? NEW_PODCASTS : NEW_PLAYLISTS;
  const items = [...fresh, ...(pod ? EPISODES : PLAYLISTS).filter((x) => !fresh.includes(x))];
  return {
    title: name,
    html: html`
    <div class="paper lib">
      <header class="lib-head">
        <nav class="crumb" aria-label="Lokasi"><a href="/">A Wave</a><i aria-hidden="true">/</i><span aria-current="page">${name}</span></nav>
        <h1 class="lib-t">${name} di <em>A Wave</em></h1>
        <p>${pod ? `${items.length} episode dari tiga channel.` : `${items.length} playlist dari tiga channel.`}</p>
      </header>
      <div class="lib-grid">${items.map(pod ? podCard : plCard)}</div>
    </div>`,
    mount(root) {
      const stopCards = mountMediaCards(root);
      const stopReveal = initReveal(root);
      return () => { stopCards(); stopReveal(); };
    },
  };
};
