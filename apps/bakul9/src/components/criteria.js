import { html } from '../lib/dom.js';
import { decoCorner, decoCrest } from './frame.js';
import { CRITERIA, CRITERIA_GROUPS } from '../data/standards.js';

const CRITERION = Object.fromEntries(CRITERIA.map((c) => [c.id, c]));

/* "Di dalam rasa" → "Di dalam" + gold "rasa", as on the About page. */
const gild = (name) => {
  const k = name.lastIndexOf(' ');
  return html`${name.slice(0, k)} <em class="accent">${name.slice(k + 1)}</em>`;
};

/* A place's notes on the 9 criteria: one Art Deco panel (the double gold
   rule, corners and crest of the About page's note card) holding the three
   places side by side, 4, 3 and 2, split by fine gold lines. Each place
   opens with its count and name over a diamond rule; each criterion keeps
   its number from the About page. */
export const criteriaNotes = (r, id = 'pk') => html`<div class="pk" data-reveal="rise">
  ${['tl', 'tr', 'bl', 'br'].map((c) => decoCorner(`${id}-${c}`, `pk-corner pk-corner--${c}`))}
  ${decoCrest(`${id}-crest`, 'pk-crest')}
  <div class="pk-cols">
    ${CRITERIA_GROUPS.map((g) => html`<section class="pk-col" aria-label="${g.name}">
      <p class="pk-head"><span class="pk-n" aria-hidden="true">${g.ids.length}</span><span class="pk-where">${gild(g.name)}</span></p>
      <span class="pk-rule" aria-hidden="true"><i></i><b></b><i></i></span>
      <dl class="pk-list">${g.ids.map((cid) => html`<div class="pk-item">
        <dt><span class="pk-num" aria-hidden="true">${CRITERION[cid].n}</span>${CRITERION[cid].name}</dt>
        <dd>${r.criteria[cid]}</dd>
      </div>`)}</dl>
    </section>`)}
  </div>
</div>`;
