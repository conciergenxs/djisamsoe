import { html, $, $$, announce, prefersReducedMotion } from '../lib/dom.js';
import { photo } from '../lib/format.js';
import { AMA, AMA_NAME, AMA_LENGTH } from '../data/ama.js';
import { USER } from './chrome.js';

/**
 * Ask Me Anything: a channel's live session with a guest star, as a
 * discussion thread.
 *
 * - The guest card: live clock and time left (a session runs two hours),
 *   who is answering, how many are here, and the channel's next session
 *   (with a reminder).
 * - The thread: the guest's opening post pinned on top, a box to ask, then
 *   the questions, sorted by votes, newest, or answered. Every question can
 *   be upvoted and replied to; the guest's answers sit inside the question.
 * - Live: other fans' questions arrive (collected under "N pertanyaan baru"
 *   so the list never jumps), votes tick up, and now and then the guest
 *   types and answers one of the questions.
 *
 * What the visitor does (questions, replies, votes, reminder) is kept in
 * localStorage, so it is still there after a reload.
 */

const LEN = AMA_LENGTH * 60e3;
const MIN = 60e3;
const num = (n) => n.toLocaleString('id-ID');
const UP = html`<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 3.5 17 12h-4.2v4.5H7.2V12H3z"/></svg>`;
const LIVE = html`<span class="ama-dot" aria-hidden="true"></span>`;

const initials = (name) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
/* A fan's mark: the first letter on one of four inks, picked by name. */
const tone = (s) => [...s].reduce((a, ch) => a + ch.charCodeAt(0), 0) % 4;
const av = (by) => html`<span class="ama-av ama-av--${tone(by)}" aria-hidden="true">${(by.match(/[a-z]/i) || ['?'])[0].toUpperCase()}</span>`;

const ago = (at, now) => {
  const m = Math.floor((now - at) / MIN);
  if (m < 1) return 'baru aja';
  if (m < 60) return `${m} menit lalu`;
  return `${Math.floor(m / 60)} jam lalu`;
};
const clock = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
const left = (ms) => {
  const m = Math.max(0, Math.ceil(ms / MIN));
  const h = Math.floor(m / 60);
  return h ? `Sisa ${h} jam ${m % 60} menit` : `Sisa ${m} menit`;
};
const when = (iso) => {
  const d = new Date(iso);
  const day = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Jakarta' });
  const hm = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
  return `${day}, ${hm} WIB`;
};

/* ---------- markup ---------- */

const reply = (r, now) => html`
  <li class="ama-r${r.mine ? ' is-mine' : ''}">
    <p class="ama-by">${r.mine ? av(USER.name) : av(r.by)}<b>${r.mine ? USER.name : `@${r.by}`}</b><time>${ago(r.at, now)}</time></p>
    <p class="ama-tx">${r.text}</p>
  </li>`;

const answer = (s, q, now) => html`
  <div class="ama-a">
    <p class="ama-by"><span class="ama-av ama-av--g" aria-hidden="true">${initials(s.guest.name)}</span><b>${s.guest.name}</b><span class="ama-gs">Guest star</span><time>${ago(q.answer.at, now)}</time></p>
    <p class="ama-tx">${q.answer.text}</p>
  </div>`;

const typing = (s) => html`<p class="ama-typing"><span class="ama-dots" aria-hidden="true"><i></i><i></i><i></i></span>${s.guest.short} lagi ngetik jawaban</p>`;

const question = (s, q, st, now) => html`
  <li class="ama-q${q.answer ? ' is-answered' : ''}${q.mine ? ' is-mine' : ''}" data-q="${q.id}">
    <div class="ama-v">
      <button type="button" class="ama-up" aria-pressed="${String(!!st.votes[q.id])}" aria-label="Naikin pertanyaan dari ${q.mine ? 'lo' : `@${q.by}`}">${UP}</button>
      <span class="ama-vn">${num(q.votes + (st.votes[q.id] ? 1 : 0))}</span>
    </div>
    <div class="ama-b">
      <p class="ama-by">${q.mine ? av(USER.name) : av(q.by)}<b>${q.mine ? USER.name : `@${q.by}`}</b>${q.mine ? html`<span class="ama-me">Pertanyaan lo</span>` : ''}<time>${ago(q.at, now)}</time></p>
      <p class="ama-tx ama-tx--q">${q.text}</p>
      ${q.answer ? answer(s, q, now) : ''}
      ${st.typing === q.id ? typing(s) : ''}
      <div class="ama-acts"><button type="button" class="ama-rb" aria-expanded="false">Balas</button>${q.replies.length ? html`<span class="ama-rc">${q.replies.length} balasan</span>` : ''}</div>
      <ol class="ama-rs">${q.replies.map((r) => reply(r, now))}</ol>
    </div>
  </li>`;

const SORTS = [['top', 'Teratas'], ['new', 'Terbaru'], ['answered', 'Dijawab']];

export const amaPanel = (channelId) => {
  const s = AMA[channelId];
  if (!s) return '';
  const g = s.guest;
  return html`
  <section class="ch-sec ama" data-ama="${channelId}" aria-labelledby="ama-title">
    <div class="sec-head">
      <h2 id="ama-title" class="h3 ch-h">${AMA_NAME}</h2>
      <p class="ama-on">${LIVE}<span>Live sekarang</span></p>
    </div>
    <div class="ama-grid">
      <aside class="ama-side" aria-label="Sesi ${AMA_NAME} ${g.name}">
        <div class="ama-card">
          <img class="ama-card-bg" src="${photo(s.photo, 900, 1100)}" alt="" loading="lazy" />
          <div class="ama-card-in">
            <p class="ama-live">${LIVE}<span>Live</span><span class="ama-clock" aria-label="Sudah berjalan">0:00:00</span></p>
            <div class="ama-bar" aria-hidden="true"><i></i></div>
            <p class="ama-left">${left(LEN)}</p>
            <div class="ama-guest">
              <span class="ama-mono" aria-hidden="true">${initials(g.name)}</span>
              <div><p class="ama-gn">${g.name}</p><p class="ama-gr">${g.role}</p></div>
            </div>
            <dl class="ama-stats">
              <div><dt>Lagi di sini</dt><dd class="ama-n-view">${num(s.viewers)}</dd></div>
              <div><dt>Pertanyaan</dt><dd class="ama-n-q">0</dd></div>
              <div><dt>Dijawab</dt><dd class="ama-n-a">0</dd></div>
            </dl>
          </div>
        </div>
        <div class="ama-next">
          <p class="ama-next-k">Sesi berikutnya</p>
          <p class="ama-next-n">${s.next.name}</p>
          <p class="ama-next-r">${s.next.role}</p>
          <p class="ama-next-t"><time datetime="${s.next.at}">${when(s.next.at)}</time></p>
          <button type="button" class="ama-remind" aria-pressed="false">Ingetin gw</button>
        </div>
      </aside>
      <div class="ama-main">
        <article class="ama-op" aria-labelledby="ama-op-t">
          <p class="ama-by"><span class="ama-av ama-av--g" aria-hidden="true">${initials(g.name)}</span><b>${g.name}</b><span class="ama-gs">Guest star</span><span class="ama-pin">Disematkan</span></p>
          <h3 id="ama-op-t" class="ama-op-t">${s.title}</h3>
          <p class="ama-tx">${s.op}</p>
        </article>
        <form class="ama-ask" novalidate>
          ${av(USER.name)}
          <div class="ama-f">
            <label class="visually-hidden" for="ama-in">Tulis pertanyaan buat ${g.name}</label>
            <textarea id="ama-in" name="q" rows="2" maxlength="280" placeholder="Tanya apa aja ke ${g.short}"></textarea>
            <div class="ama-fb">
              <span class="ama-cnt" aria-hidden="true">0/280</span>
              <p class="ama-err" role="alert"></p>
              <button class="btn ama-send" type="submit">Kirim</button>
            </div>
          </div>
        </form>
        <div class="ama-tools">
          <div class="ama-sort" role="group" aria-label="Urutkan pertanyaan">
            ${SORTS.map(([k, l]) => html`<button type="button" data-sort="${k}" aria-pressed="${String(k === 'top')}">${l}</button>`)}
          </div>
          <p class="ama-status" aria-live="polite"></p>
        </div>
        <div class="ama-newwrap" aria-live="polite"><button type="button" class="ama-new" hidden></button></div>
        <ol class="ama-list"></ol>
      </div>
    </div>
  </section>`;
};

/* ---------- live ---------- */

export const mountAma = (root) => {
  const el = $('.ama', root);
  if (!el) return () => {};
  const s = AMA[el.dataset.ama];
  const calm = prefersReducedMotion();
  const KEY = `awave:ama:${s.id}`;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(`${KEY}:${k}`)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(`${KEY}:${k}`, JSON.stringify(v)); } catch { /* private mode */ } };

  // When the session started, as this visitor sees it: fixed on the first
  // visit, started over once a full session has passed.
  let start = load('start', 0);
  if (!start || Date.now() - start > LEN - 5 * MIN) { start = Date.now() - s.since * MIN; save('start', start); ['mine', 'replies', 'arrived', 'answered', 'votes'].forEach((k) => localStorage.removeItem(`${KEY}:${k}`)); }
  const t0 = start + s.since * MIN; // "now" on the first visit: the thread's ages count back from here

  // The visitor's own things.
  const st = { votes: load('votes', {}), typing: null, sort: 'top' };
  const mine = load('mine', []);
  const myReplies = load('replies', {});
  const arrived = load('arrived', []); // [index into incoming, time]
  const answered = load('answered', {}); // question id -> time answered live

  // The thread.
  const qs = s.thread.map((q) => ({
    id: q.id, by: q.by, text: q.text, votes: q.votes, at: t0 - q.ago * MIN,
    answer: q.answer ? { text: q.answer.text, at: t0 - (q.ago - q.answer.after) * MIN } : null,
    replies: (q.replies || []).map((r) => ({ by: r.by, text: r.text, at: t0 - r.ago * MIN })),
  }));
  const soon = s.soon.filter(([id]) => !answered[id]);
  s.soon.forEach(([id, text]) => { if (answered[id]) { const q = qs.find((x) => x.id === id); if (q) q.answer = { text, at: answered[id] }; } });
  arrived.forEach(([i, at]) => qs.push({ id: `in${i}`, by: s.incoming[i][0], text: s.incoming[i][1], votes: 1 + (i % 4), at, answer: null, replies: [] }));
  mine.forEach((m) => qs.push({ ...m, mine: true, answer: null, replies: [] }));
  qs.forEach((q) => (myReplies[q.id] || []).forEach((r) => q.replies.push({ ...r, mine: true })));
  let fresh = []; // arrived while the visitor reads, not in the list yet

  const list = $('.ama-list', el);
  const now = () => Date.now();

  const sorted = () => {
    const all = qs.slice();
    if (st.sort === 'new') return all.sort((a, b) => b.at - a.at);
    if (st.sort === 'answered') return all.filter((q) => q.answer).sort((a, b) => b.answer.at - a.answer.at);
    // Top: the visitor's own fresh questions first, so they see them land.
    return all.sort((a, b) => (b.mine && now() - b.at < 10 * MIN) - (a.mine && now() - a.at < 10 * MIN) || (b.votes + (st.votes[b.id] ? 1 : 0)) - (a.votes + (st.votes[a.id] ? 1 : 0)));
  };
  const counts = () => {
    $('.ama-n-q', el).textContent = num(qs.length);
    $('.ama-n-a', el).textContent = num(qs.filter((q) => q.answer).length);
    $('[data-sort="answered"]', el).textContent = `Dijawab ${qs.filter((q) => q.answer).length}`;
  };
  const render = (flash) => {
    const items = sorted();
    list.innerHTML = items.length ? items.map((q) => question(s, q, st, now()).toString()).join('')
      : html`<li class="ama-empty">Belum ada yang dijawab. ${s.guest.short} lagi milih pertanyaan.</li>`.toString();
    if (flash && !calm) flash.forEach((id) => $(`[data-q="${id}"]`, list)?.classList.add('is-fresh'));
    counts();
  };
  const card = (id) => $(`[data-q="${id}"]`, list);

  /* Sorting. */
  const sortBtns = $$('[data-sort]', el);
  const setSort = (k) => {
    st.sort = k;
    sortBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sort === k)));
    render();
  };
  sortBtns.forEach((b) => b.addEventListener('click', () => setSort(b.dataset.sort)));

  /* New questions from others, held under a button. */
  const newBtn = $('.ama-new', el);
  const showNew = () => {
    newBtn.hidden = !fresh.length;
    newBtn.textContent = `${fresh.length} pertanyaan baru`;
  };
  newBtn.addEventListener('click', () => {
    const ids = fresh.map((q) => q.id);
    qs.push(...fresh);
    fresh = [];
    showNew();
    st.sort = 'new';
    sortBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sort === 'new')));
    render(ids);
  });

  /* Asking. */
  const form = $('.ama-ask', el);
  const input = $('#ama-in', form);
  const cnt = $('.ama-cnt', form);
  const err = $('.ama-err', form);
  input.addEventListener('input', () => { cnt.textContent = `${input.value.length}/280`; if (err.textContent) err.textContent = ''; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim().replace(/\s+/g, ' ');
    if (text.length < 8) { err.textContent = 'Pertanyaannya kependekan, tambahin dikit lagi ya.'; input.focus(); return; }
    const q = { id: `me${Date.now()}`, by: USER.name, text, votes: 0, at: now(), mine: true };
    mine.push(q);
    save('mine', mine);
    st.votes[q.id] = true; // your own question starts with your vote, as on a forum
    save('votes', st.votes);
    qs.push({ ...q, answer: null, replies: [] });
    input.value = '';
    cnt.textContent = '0/280';
    if (st.sort === 'answered') setSort('top'); else render([q.id]);
    announce('Pertanyaan lo udah masuk.');
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) form.requestSubmit(); });

  /* Votes, replies: one listener for the whole list. */
  list.addEventListener('click', (e) => {
    const li = e.target.closest('.ama-q');
    if (!li) return;
    const q = qs.find((x) => x.id === li.dataset.q);
    const up = e.target.closest('.ama-up');
    if (up) {
      st.votes[q.id] = !st.votes[q.id];
      if (!st.votes[q.id]) delete st.votes[q.id];
      save('votes', st.votes);
      up.setAttribute('aria-pressed', String(!!st.votes[q.id]));
      $('.ama-vn', li).textContent = num(q.votes + (st.votes[q.id] ? 1 : 0));
      return;
    }
    const rb = e.target.closest('.ama-rb');
    if (rb) {
      let f = $('.ama-rf', li);
      if (f) { f.remove(); rb.setAttribute('aria-expanded', 'false'); rb.focus(); return; }
      rb.setAttribute('aria-expanded', 'true');
      $('.ama-acts', li).insertAdjacentHTML('afterend', html`
        <form class="ama-rf" novalidate>
          <label class="visually-hidden" for="rf-${q.id}">Balas pertanyaan ini</label>
          <textarea id="rf-${q.id}" rows="2" maxlength="280" placeholder="Tulis balasan"></textarea>
          <div class="ama-rf-b"><button type="button" class="ama-rf-x">Batal</button><button type="submit" class="btn ama-send">Balas</button></div>
        </form>`.toString());
      f = $('.ama-rf', li);
      $('textarea', f).focus();
    }
    if (e.target.closest('.ama-rf-x')) {
      $('.ama-rf', li)?.remove();
      const b = $('.ama-rb', li);
      b.setAttribute('aria-expanded', 'false');
      b.focus();
    }
  });
  list.addEventListener('submit', (e) => {
    const f = e.target.closest('.ama-rf');
    if (!f) return;
    e.preventDefault();
    const li = f.closest('.ama-q');
    const q = qs.find((x) => x.id === li.dataset.q);
    const ta = $('textarea', f);
    const text = ta.value.trim().replace(/\s+/g, ' ');
    if (text.length < 2) { ta.focus(); return; }
    const r = { by: USER.name, text, at: now() };
    (myReplies[q.id] ||= []).push(r);
    save('replies', myReplies);
    q.replies.push({ ...r, mine: true });
    $('.ama-rs', li).insertAdjacentHTML('beforeend', reply({ ...r, mine: true }, now()).toString());
    const rc = $('.ama-rc', li);
    if (rc) rc.textContent = `${q.replies.length} balasan`;
    else $('.ama-acts', li).insertAdjacentHTML('beforeend', html`<span class="ama-rc">1 balasan</span>`.toString());
    f.remove();
    const rb = $('.ama-rb', li);
    rb.setAttribute('aria-expanded', 'false');
    rb.focus();
    announce('Balasan lo udah masuk.');
  });

  /* Reminder for the next session. */
  const remind = $('.ama-remind', el);
  const setRemind = (on) => { remind.setAttribute('aria-pressed', String(on)); remind.textContent = on ? 'Udah diingetin' : 'Ingetin gw'; };
  setRemind(!!load('remind', false));
  remind.addEventListener('click', () => {
    const on = remind.getAttribute('aria-pressed') !== 'true';
    save('remind', on);
    setRemind(on);
    announce(on ? `Oke, nanti lo diingetin sebelum sesi ${s.next.name} mulai.` : 'Pengingat dimatiin.');
  });

  /* The clock, the room, the timers. */
  const clockEl = $('.ama-clock', el);
  const barEl = $('.ama-bar i', el);
  const leftEl = $('.ama-left', el);
  const viewEl = $('.ama-n-view', el);
  const status = $('.ama-status', el);
  let viewers = s.viewers + Math.round((now() - t0) / 20000);
  const timers = [];
  const every = (ms, fn) => timers.push(setInterval(fn, ms));
  const after = (ms, fn) => timers.push(setTimeout(fn, ms));
  const tick = () => {
    const run = now() - start;
    clockEl.textContent = clock(run);
    barEl.style.transform = `scaleX(${Math.min(1, run / LEN).toFixed(4)})`;
    leftEl.textContent = left(LEN - run);
  };
  tick();
  every(1000, tick);
  every(4000, () => { viewers += Math.round((Math.random() - 0.35) * 9); viewEl.textContent = num(viewers); });
  // Ages ("12 menit lalu") refresh each half minute.
  every(30000, () => $$('time', list).forEach((t) => {
    const li = t.closest('.ama-r, .ama-a, .ama-q');
    if (!li) return;
    const q = qs.find((x) => x.id === t.closest('.ama-q')?.dataset.q);
    if (!q) return;
    if (t.closest('.ama-a')) t.textContent = ago(q.answer.at, now());
    else if (!t.closest('.ama-r')) t.textContent = ago(q.at, now());
  }));
  // Votes come in, mostly on the questions near the top.
  every(2600, () => {
    const pool = qs.slice().sort((a, b) => b.votes - a.votes).slice(0, 6).concat(qs.filter((q) => q.mine));
    const q = pool[Math.floor(Math.random() * pool.length)];
    if (!q) return;
    q.votes += 1 + Math.floor(Math.random() * (q.mine ? 2 : 4));
    const c = card(q.id);
    if (c) $('.ama-vn', c).textContent = num(q.votes + (st.votes[q.id] ? 1 : 0));
  });
  // Other fans ask.
  let nextIn = arrived.length;
  const ask = () => {
    if (nextIn >= s.incoming.length) return;
    const i = nextIn++;
    const at = now();
    arrived.push([i, at]);
    save('arrived', arrived);
    fresh.push({ id: `in${i}`, by: s.incoming[i][0], text: s.incoming[i][1], votes: 1, at, answer: null, replies: [] });
    showNew();
    after(9000 + Math.random() * 9000, ask);
  };
  after(7000, ask);
  // The guest answers, one question at a time.
  const answerNext = (k) => {
    const job = soon[k];
    if (!job) return;
    const [id, text] = job;
    const q = qs.find((x) => x.id === id);
    if (!q || q.answer) { answerNext(k + 1); return; }
    st.typing = id;
    status.textContent = `${s.guest.short} lagi jawab @${q.by}`;
    card(id)?.querySelector('.ama-acts')?.insertAdjacentHTML('beforebegin', typing(s).toString());
    after(9000, () => {
      st.typing = null;
      q.answer = { text, at: now() };
      answered[id] = q.answer.at;
      save('answered', answered);
      status.textContent = '';
      const c = card(id);
      if (c) {
        $('.ama-typing', c)?.remove();
        $('.ama-acts', c).insertAdjacentHTML('beforebegin', answer(s, q, now()).toString());
        c.classList.add('is-answered');
        if (!calm) $('.ama-a', c).classList.add('is-fresh');
      } else if (st.sort === 'answered') render([id]);
      counts();
      announce(`${s.guest.short} jawab pertanyaan @${q.by}.`);
      after(40000 + Math.random() * 25000, () => answerNext(k + 1));
    });
  };
  after(15000, () => answerNext(0));

  render();
  return () => timers.forEach((t) => { clearInterval(t); clearTimeout(t); });
};
