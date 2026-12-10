import { html, raw, $, $$, announce, prefersReducedMotion } from '../lib/dom.js';
import { emblem, icon, dssLogo } from './graphics.js';
import { STAR, AWARD, INFO } from './dss-icons.js';
import { levelMark } from './ui.js';
import { saved } from '../store/saved.js';
import { visited } from '../store/visited.js';
import { longDate } from '../lib/format.js';
import { img } from '../lib/image.js';
import { getRestaurantsBySlugs } from '../services/api.js';
import { navigate } from '../lib/router.js';

/* Parent-site chrome. Bakul 9 is a section inside djisamsoe.id, so the header
   (signed-in version), footer and health-warning bar match the parent site,
   measured from a signed-in session. The account shown is an example. */
const DSS = 'https://djisamsoe.id';
const IMG = '/images/dss';
/* Bakul 9 sits in the parent nav after Waktu Bagian Jeda and is the active
   item on these pages; Ajak Teman moves into the Menu dropdown. */
const DSS_NAV = [
  { label: 'Home', icon: 'nav-home-off.svg', href: `${DSS}/br` },
  { label: 'Waktu Bagian Jeda', icon: 'nav-waktu.png', href: `${DSS}/waktu-bagian-jeda/br` },
  { label: 'Bakul 9', icon: null, href: '/', active: true },
  { label: 'Ruang Jeda', icon: 'nav-ruang.png', href: `${DSS}/ruang-jeda/br` },
];
const DSS_MENU = [
  { title: 'Ajak Teman', desc: 'Ajak teman dan dapatkan poin', href: `${DSS}/mgm`, img: null, icon: 'nav-ajak.png' },
  { title: 'Tentang DJI SAM SOE.ID', desc: 'Cari tahu tentang DJI SAM SOE.ID', href: `${DSS}/about/br`, img: 'menu-0.jpg' },
  { title: 'Event', desc: 'Temukan berbagai acara seru buat kamu', href: `${DSS}/events`, img: 'menu-1.jpg' },
  { title: 'Trending Content', desc: 'Lihat konten inspiratif yang sedang naik daun di sini!', href: `${DSS}/br/popular-konten`, img: 'menu-2.jpg' },
  { title: 'Engagement', desc: 'Ikuti semua tantangan DjiSamSoe.id di sini!', href: `${DSS}/br/games`, img: 'menu-3.jpg' },
];
/* Phone tab bar (parent site): Bakul 9 takes Ajak Teman's place, as in the
   desktop nav, and Ajak Teman sits in the Menu. */
const DSS_TABS = [
  { label: 'Home', icon: 'nav-home-off.svg', href: `${DSS}/br` },
  { label: 'Ruang Jeda', icon: 'nav-ruang.png', href: `${DSS}/ruang-jeda/br` },
  { label: 'Waktu Bagian Jeda', icon: 'tab-waktu.png', href: `${DSS}/waktu-bagian-jeda/br`, centre: true },
  { label: 'Bakul 9', icon: null, href: '/', active: true },
  { label: 'Profile', icon: 'tab-profile.png', href: `${DSS}/profil/br` },
];
/* Links at the foot of the phone Menu (parent site) */
const DSS_LINKS = [
  { label: 'Syarat & Ketentuan', icon: 'link-syarat.png', href: `${DSS}/syarat-ketentuan/br` },
  { label: 'Kebijakan Privasi', icon: 'link-privasi.png', href: 'https://www.pmiprivacy.com/indonesia/id/consumer/' },
  { label: 'Perihal Merokok', icon: 'link-merokok.png', href: 'https://www.sampoerna.com/resources/docs/default-source/market_pages_smoke_and_health/health-effects-of-smoking-id.pdf?sfvrsn=d07f50b4_2' },
  { label: 'Pengaturan Akun', icon: 'link-akun.png', href: `${DSS}/profil/pengaturan-akun/br` },
  { label: 'Bantuan', icon: 'link-bantuan.png', href: `${DSS}/help/br` },
  { label: 'Hubungi Kami', icon: 'link-hubungi.png', href: `${DSS}/hubungi-kami/br` },
  { label: 'Sitemap', icon: 'link-sitemap.png', href: `${DSS}/sitemap/br` },
];
const ACCOUNT = { name: 'Andi', points: '1.250', tier: 'Bronze', today: '50', friends: '+0' };
const chevron = (cls = 'dss-chevron') => raw(`<svg class="${cls}" viewBox="0 0 20 21" width="20" height="21" fill="none" aria-hidden="true"><path d="M15.8346 8L10.0013 13.8333L4.16797 8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>`);
/* Bakul 9's nav icon: the rating star in the parent site's active gold */
const bakulIcon = raw('<svg class="dss-nav-svg" viewBox="0 0 39 38" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M19.2935 0L23.7627 7.31176L31.8862 4.58337L30.6099 13.0572L38.5866 16.1889L32.162 21.8598L36.2596 29.3861L27.6928 29.6007L25.9939 38L19.2935 32.6578L12.593 38L10.8941 29.6007L2.32739 29.3861L6.42496 21.8598L0.000352585 16.1889L7.97709 13.0572L6.70078 4.58337L14.8243 7.31176L19.2935 0Z"/></svg>');
const arrowRight = raw('<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.66667 11.3333L10 8L6.66667 4.66667" stroke="#15130c" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/></svg>');

const menuCard = (m) => html`<li><a href="${m.href}" class="dss-menu-item">
  <span class="dss-menu-thumb">${m.img ? html`<img src="${IMG}/${m.img}" alt="" width="46" height="46" />` : html`<span class="dss-menu-icon"><img src="${IMG}/${m.icon}" alt="" width="28" height="28" /></span>`}</span>
  <span class="dss-menu-text"><span class="dss-menu-title">${m.title}</span><span class="dss-menu-desc">${m.desc}</span></span>
  <span class="dss-menu-go">${arrowRight}</span>
</a></li>`;

/* Pitch build: links in the parent-site chrome (header, Menu dropdown, account
   panel, floating shortcut, footer) that lead off Bakul 9 stay live, with hover
   and focus, but a click keeps the visitor here. Internal Bakul 9 routes still
   navigate. Remove this before launch so the parent links work. */
const PARENT_CHROME = '#site-header, .dss-float, .dss-tabbar, #menu, #site-footer';
const holdParentLinks = () => {
  const hold = (e) => {
    const a = e.target.closest('a[href]');
    if (!a || !a.closest(PARENT_CHROME)) return;
    if (new URL(a.href, location.href).origin === location.origin) return;
    e.preventDefault();
  };
  document.addEventListener('click', hold, true);
  document.addEventListener('auxclick', hold, true);
};

export const renderHeader = () => {
  holdParentLinks();
  const el = $('#site-header');
  el.innerHTML = html`
    <div class="dss-bar">
      <a href="${DSS}/br" class="dss-home" aria-label="Dji Sam Soe, beranda"><img src="${IMG}/logo-dji-sam-soe.png" alt="" width="166" height="40" /></a>
      <nav class="dss-nav" aria-label="Djisamsoe.id">
        ${DSS_NAV.map((n) => html`<a class="dss-nav-item ${n.active ? 'is-active' : ''}" href="${n.href}" ${n.active ? html`aria-current="page"` : ''}>${n.icon ? html`<img src="${IMG}/${n.icon}" alt="" width="24" height="24" />` : bakulIcon}<span>${n.label}</span></a>`)}
        <div class="dss-pop">
          <button type="button" class="dss-nav-item" data-dss-toggle="menu" aria-haspopup="true" aria-expanded="false" aria-controls="dss-menu-panel"><img src="${IMG}/nav-menu.png" alt="" width="24" height="24" /><span>Menu</span>${chevron()}</button>
          <div class="dss-menu-panel" id="dss-menu-panel" data-dss-panel="menu" hidden>
            <ul role="list">${DSS_MENU.map(menuCard)}</ul>
          </div>
        </div>
      </nav>
      <div class="dss-end">
        <a href="${DSS}/notifications" class="dss-bell" aria-label="Notifikasi"><img src="${IMG}/notif-bell.png" alt="" width="24" height="24" /></a>
        <div class="dss-account" data-dss-account>
          <div class="dss-account-row">
            <a href="${DSS}/profil/br" class="dss-hi"><span class="dss-avatar"><img src="${IMG}/avatar.svg" alt="" width="21" height="21" /></span><span>Hi, <b>${ACCOUNT.name}!</b></span></a>
            <span class="dss-divider" aria-hidden="true"></span>
            <a href="${DSS}/profil/br" class="dss-chip"><img src="${IMG}/icon-poin.png" alt="" width="20" height="20" /><span>${ACCOUNT.points} Poin</span></a>
            <a href="${DSS}/profil/br" class="dss-chip"><img src="${IMG}/icon-bronze.png" alt="" width="20" height="20" /><span>${ACCOUNT.tier}</span></a>
            <button type="button" class="dss-chip dss-chip--icon" data-dss-toggle="account" aria-expanded="false" aria-controls="dss-account-panel" aria-label="Ringkasan akun">${chevron('dss-chevron dss-chevron--light')}</button>
          </div>
          <div class="dss-account-panel" id="dss-account-panel" data-dss-panel="account" hidden>
            <div class="dss-stats">
              <p><span class="dss-stat-label"><span class="dss-stat-icon">${raw(STAR)}</span>Poinmu Hari Ini</span><span class="dss-stat-value">${ACCOUNT.today} Poin ${raw(INFO)}</span></p>
              <p><span class="dss-stat-label"><span class="dss-stat-icon">${raw(AWARD)}</span>Tantangan Ajak Teman</span><span class="dss-stat-value">${ACCOUNT.friends} Teman</span></p>
            </div>
            <div class="dss-actions">
              <a href="${DSS}/profil/br" class="dss-action"><img src="${IMG}/calendar.png" alt="" width="16" height="16" /><span>Daily Check-in</span></a>
              <a href="${DSS}/profil/br" class="dss-action"><img src="${IMG}/edit-button.svg" alt="" width="16" height="16" /><span>Edit Profile</span></a>
            </div>
          </div>
        </div>
        <button type="button" class="dss-burger" data-open-menu aria-haspopup="dialog" aria-label="Buka menu"><span></span><span></span><span></span></button>
      </div>
    </div>`.toString();

  // Floating shortcut (parent site): a gold tab on the right edge that slides
  // out to the full "Add to desktop" prompt.
  const fl = document.createElement('aside');
  fl.className = 'dss-float';
  fl.setAttribute('aria-label', 'Pintasan Djisamsoe.id');
  fl.innerHTML = html`
    <button type="button" class="dss-float-toggle" aria-expanded="false" aria-controls="dss-float-body" aria-label="Buka pintasan Add to desktop">${chevron('dss-chevron')}</button>
    <div class="dss-float-body" id="dss-float-body">
      <img src="${IMG}/install-app.png" alt="" width="80" height="64" />
      <p class="dss-float-text">Add icon to your DESKTOP &amp; GET +1000 POINTS NOW!</p>
      <a class="dss-float-cta" href="${DSS}/br"><span>Add to desktop</span></a>
    </div>`.toString();
  document.body.append(fl);

  // Phone tab bar (parent site), above the health warning.
  const tabs = document.createElement('nav');
  tabs.className = 'dss-tabbar';
  tabs.setAttribute('aria-label', 'Djisamsoe.id');
  tabs.innerHTML = html`<ul role="list">${DSS_TABS.map((t) => html`<li><a class="dss-tab ${t.centre ? 'dss-tab--waktu' : ''} ${t.active ? 'is-active' : ''}" href="${t.href}" ${t.active ? html`aria-current="page"` : ''} ${t.centre ? html`aria-label="${t.label}"` : ''}>${t.icon ? html`<img src="${IMG}/${t.icon}" alt="" width="${t.centre ? 65 : 24}" height="${t.centre ? 80 : 24}" />` : bakulIcon}${t.centre ? '' : html`<span>${t.label}</span>`}</a></li>`)}</ul>`.toString();
  document.body.append(tabs);
  const flBtn = fl.querySelector('.dss-float-toggle');
  const setFloat = (open) => { fl.classList.toggle('is-open', open); flBtn.setAttribute('aria-expanded', String(open)); flBtn.setAttribute('aria-label', open ? 'Tutup pintasan' : 'Buka pintasan Add to desktop'); };
  flBtn.addEventListener('click', (e) => { e.stopPropagation(); setFloat(!fl.classList.contains('is-open')); });
  fl.querySelector('.dss-float-body').addEventListener('click', (e) => { if (!fl.classList.contains('is-open') && !e.target.closest('a')) setFloat(true); });

  // Menu dropdown and account panel: one open at a time; Esc or a click outside closes
  const toggles = [...el.querySelectorAll('[data-dss-toggle]')];
  const panelFor = (t) => el.querySelector(`[data-dss-panel="${t.dataset.dssToggle}"]`);
  const closeAll = (except) => toggles.forEach((t) => { if (t === except) return; panelFor(t).hidden = true; t.setAttribute('aria-expanded', 'false'); el.querySelector('[data-dss-account]').classList.toggle('is-open', except?.dataset.dssToggle === 'account'); });
  toggles.forEach((t) => t.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = panelFor(t).hidden;
    closeAll(open ? t : null);
    panelFor(t).hidden = !open;
    t.setAttribute('aria-expanded', String(open));
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.dss-pop, [data-dss-account]')) closeAll(null); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(null); });
  // A link in either panel closes it, so the click still feels answered
  el.addEventListener('click', (e) => { if (e.target.closest('[data-dss-panel] a')) closeAll(null); });
};

export const markActiveNav = (path) => {
  $$('[data-nav]').forEach((a) => {
    const on = path === a.dataset.nav || path.startsWith(a.dataset.nav + '/') || (a.dataset.nav === '/panduan' && (path.startsWith('/koleksi') || path.startsWith('/tempat')));
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
};

/* ---- Phone Menu (parent site): opened by the header's burger ---------- */
const closeX = raw('<svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true"><path d="M1 1L11 11M1 11L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const menuDialog = () => html`
  <dialog data-lenis-prevent class="dss-mmenu" id="menu" aria-labelledby="dss-mmenu-title">
    <div class="dss-mmenu-in">
      <div class="dss-mmenu-top">
        <h2 id="dss-mmenu-title" class="dss-mmenu-title">Menu</h2>
        <button type="button" class="dss-mmenu-x" data-close aria-label="Tutup menu">${closeX}</button>
      </div>
      <ul role="list" class="dss-mmenu-cards">${DSS_MENU.map(menuCard)}</ul>
      <hr class="dss-mmenu-rule" />
      <a href="${DSS}/br" class="dss-mmenu-out"><span>Keluar</span></a>
      <hr class="dss-mmenu-rule" />
      <ul role="list" class="dss-mmenu-links">${DSS_LINKS.map((l) => html`<li><a href="${l.href}"><img src="${IMG}/${l.icon}" alt="" width="24" height="24" /><span>${l.label}</span></a></li>`)}</ul>
    </div>
  </dialog>`;

/* ---- Saved drawer ------------------------------------------------------
   The reader's two lists, as in the Michelin Guide: places saved for later
   (Tersimpan) and places already visited (Dikunjungi), one tab each. */
const LISTS = [
  { id: 'saved', name: 'Tersimpan', count: () => saved.count() },
  { id: 'visited', name: 'Dikunjungi', count: () => visited.count() },
];
let listTab = 'saved';

const savedDialog = () => html`
  <dialog data-lenis-prevent class="drawer" id="saved-drawer" aria-labelledby="saved-title">
    <div class="drawer-inner">
      <div class="drawer-head">
        <h2 id="saved-title" class="visually-hidden">Daftar tempat saya</h2>
        <div class="drawer-tabs" role="tablist" aria-labelledby="saved-title">
          ${LISTS.map((l) => html`<button type="button" role="tab" class="drawer-tab" id="tab-${l.id}" data-list-tab="${l.id}" aria-controls="saved-panel" aria-selected="false">${l.name}<span class="drawer-tab-n" data-list-count="${l.id}">${l.count() || ''}</span></button>`)}
        </div>
        <button type="button" class="tool" data-close aria-label="Tutup">${icon('close')}</button>
      </div>
      <div class="drawer-body" id="saved-panel" role="tabpanel" data-saved-list></div>
    </div>
  </dialog>`;

/* ---- Account (placeholder) ---------------------------------------------
   Accounts are not built yet. The dialog says so plainly and gives access to
   the places saved in this browser, which used to sit in the header. */
const accountDialog = () => html`
  <dialog data-lenis-prevent class="account" id="account" aria-labelledby="account-title">
    <div class="account-inner">
      <button type="button" class="tool account-close" data-close aria-label="Tutup">${icon('close')}</button>
      ${emblem({ className: 'account-emblem' })}
      <h2 id="account-title" class="t-h3">Masuk ke Bakul 9</h2>
      <p class="t-small t-muted">Tempat yang Anda simpan dan yang sudah Anda kunjungi tercatat di perangkat ini.</p>
      <div class="account-lists">
        <button type="button" class="btn" data-open-saved="saved">Lihat Tersimpan <span class="saved-count" data-saved-count>${saved.count() || ''}</span></button>
        <button type="button" class="btn" data-open-saved="visited">Lihat Dikunjungi <span class="saved-count" data-list-count="visited">${visited.count() || ''}</span></button>
      </div>
    </div>
  </dialog>`;

export const savedListMarkup = (list) => {
  if (!list.length) {
    return html`<div class="saved-empty">
      <p class="t-lead">Belum ada tempat yang disimpan.</p>
      <p class="t-small t-muted">Tandai tempat dari Panduan dengan ikon ${icon('bookmark', 'icon-inline')}. Daftarnya muncul di sini dan di beranda.</p>
      <a href="/panduan" class="btn" data-close>Buka Panduan</a>
    </div>`;
  }
  return html`<ul role="list" class="saved-list">${list.map((r) => html`
    <li class="saved-item">
      <a href="/tempat/${r.slug}" class="saved-link" data-close>
        <span class="media media--1x1 graded">${img(r.hero, { alt: '', sizes: '88px', ratio: 1, max: 480 })}</span>
        <span class="saved-text">
          <span class="saved-name">${r.name}</span>
          <span class="t-meta">${r.area}, ${r.city}</span>
          ${levelMark(r)}
        </span>
      </a>
      <button type="button" class="saved-remove" data-unsave="${r.slug}" aria-label="Hapus ${r.name} dari Tersimpan">${icon('close')}</button>
    </li>`)}</ul>`;
};

export const visitedListMarkup = (list) => {
  if (!list.length) {
    return html`<div class="saved-empty">
      <p class="t-lead">Belum ada tempat yang ditandai.</p>
      <p class="t-small t-muted">Sudah makan di salah satu tempat kami? Buka halamannya dan pilih ${icon('visited', 'icon-inline')} Pernah ke sini. Tempat itu tercatat di sini bersama tanggal kunjungannya.</p>
      <a href="/panduan" class="btn" data-close>Buka Panduan</a>
    </div>`;
  }
  return html`<ul role="list" class="saved-list">${list.map((r) => html`
    <li class="saved-item">
      <a href="/tempat/${r.slug}" class="saved-link" data-close>
        <span class="media media--1x1 graded">${img(r.hero, { alt: '', sizes: '88px', ratio: 1, max: 480 })}</span>
        <span class="saved-text">
          <span class="saved-name">${r.name}</span>
          <span class="t-meta">${r.area}, ${r.city}</span>
          <span class="saved-been">${icon('check')}Dikunjungi ${longDate(visited.date(r.slug))}</span>
        </span>
      </a>
      <button type="button" class="saved-remove" data-unvisit="${r.slug}" data-name="${r.name}" aria-label="Hapus ${r.name} dari Dikunjungi">${icon('close')}</button>
    </li>`)}</ul>`;
};

const refreshSaved = async () => {
  const box = $('[data-saved-list]');
  if (!box) return;
  $$('[data-list-tab]').forEach((t) => {
    const on = t.dataset.listTab === listTab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
  });
  box.setAttribute('aria-labelledby', `tab-${listTab}`);
  const tab = listTab;
  const list = await getRestaurantsBySlugs(tab === 'visited' ? visited.all() : saved.all());
  if (tab !== listTab) return;   // switched tabs while loading
  box.innerHTML = (tab === 'visited' ? visitedListMarkup(list) : savedListMarkup(list)).toString();
};

/* ---- Footer ------------------------------------------------------------ */
export const renderFooter = () => {
  const links = [
    ['Syarat & Ketentuan', `${DSS}/syarat-ketentuan/ub`],
    ['Kebijakan Privasi', 'https://www.pmiprivacy.com/indonesia/id/consumer/'],
    ['Perihal Merokok', 'https://www.sampoerna.com/resources/docs/default-source/market_pages_smoke_and_health/health-effects-of-smoking-id.pdf?sfvrsn=d07f50b4_2'],
    ['Pengaturan Akun', `${DSS}/profil/ub/pengaturan-akun`],
    ['Bantuan', `${DSS}/help/ub`],
    ['Pemberitahuan Kuki', null],
    ['Sitemap', `${DSS}/sitemap/ub`],
  ];
  $('#site-footer').innerHTML = html`
    <div class="dss-foot-links">
      <ul role="list">
        ${links.map(([t, href]) => html`<li>${href ? html`<a href="${href}">${t}</a>` : html`<button type="button">${t}</button>`}</li>`)}
      </ul>
    </div>
    <p class="dss-foot-legal">©2026 Dji Sam Soe.id Website ini ditujukan untuk perokok dewasa berusia 21+ dan berdomisili di Indonesia.</p>`.toString();

  // Health warning, fixed to the foot of the screen on every page (as on the parent site)
  $('#site-warning').innerHTML = html`
    <aside class="dss-warning" aria-label="Peringatan kesehatan">
      <img src="/images/dss/peringatan.jpg" alt="Gambar peringatan kesehatan: kanker tenggorokan" width="259" height="142" />
      <p><strong>PERINGATAN:</strong><span>KARENA MEROKOK, SAYA TERKENA KANKER TENGGOROKAN. LAYANAN BERHENTI MEROKOK (0800-177-6565)</span><span>DILARANG MENJUAL DAN MEMBERI KEPADA ORANG DI BAWAH USIA 21 TAHUN DAN PEREMPUAN HAMIL</span></p>
      <span class="dss-21" aria-label="21 tahun ke atas">21+</span>
    </aside>`.toString();
};

/* ---- Overlays + global interactions ----------------------------------- */
export const mountOverlays = () => {
  $('#overlays').innerHTML = html`${menuDialog()}${savedDialog()}${accountDialog()}`.toString();
  const menu = $('#menu');
  const drawer = $('#saved-drawer');
  const account = $('#account');

  const open = (dlg) => {
    dlg.showModal();
    document.documentElement.classList.add('has-dialog');
    requestAnimationFrame(() => dlg.classList.add('is-open'));
  };
  const close = (dlg) => {
    if (!dlg.open) return;
    dlg.classList.remove('is-open');
    document.documentElement.classList.remove('has-dialog');
    const done = () => dlg.close();
    if (prefersReducedMotion()) done();
    else setTimeout(done, 420);
  };

  [menu, drawer, account].forEach((dlg) => {
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(dlg); });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) close(dlg); // backdrop
      if (e.target.closest('[data-close]')) close(dlg);
    });
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-menu]')) open(menu);
    if (e.target.closest('[data-open-account]')) open(account);
    const opener = e.target.closest('[data-open-saved]');
    if (opener) {
      listTab = opener.dataset.openSaved === 'visited' ? 'visited' : 'saved';
      // One modal at a time: Tersimpan opens from the menu or the account dialog.
      [menu, account].forEach((d) => {
        if (d.open) { d.classList.remove('is-open'); d.close(); }
      });
      document.documentElement.classList.remove('has-dialog');
      refreshSaved();
      open(drawer);
    }

    const tab = e.target.closest('[data-list-tab]');
    if (tab && tab.dataset.listTab !== listTab) {
      listTab = tab.dataset.listTab;
      refreshSaved();
    }

    const unvisit = e.target.closest('[data-unvisit]');
    if (unvisit) {
      visited.remove(unvisit.dataset.unvisit);
      announce(`${unvisit.dataset.name} dihapus dari Dikunjungi`);
    }

    const unsave = e.target.closest('[data-unsave]');
    if (unsave) {
      saved.remove(unsave.dataset.unsave);
      announce('Dihapus dari Tersimpan');
    }

    // Any save toggle anywhere on the page.
    const btn = e.target.closest('[data-save]');
    if (btn) {
      e.preventDefault();
      const on = saved.toggle(btn.dataset.save);
      announce(on ? `${btn.dataset.name} disimpan` : `${btn.dataset.name} dihapus dari Tersimpan`);
    }
  });

  // Keep every save button + the drawer in sync with the store.
  saved.subscribe(() => {
    $$('[data-save]').forEach((b) => {
      const on = saved.has(b.dataset.save);
      b.setAttribute('aria-pressed', String(on));
      const label = b.querySelector('[data-save-label]');
      if (label) label.textContent = on ? 'Tersimpan' : 'Simpan tempat';
    });
    if (drawer.open && listTab === 'saved') refreshSaved();
    $$('[data-saved-count], [data-list-count="saved"]').forEach((c) => { c.textContent = saved.count() || ''; });
  });

  // Visited marks on cards, the tab count and the open list follow the store.
  visited.subscribe(() => {
    $$('[data-been]').forEach((m) => { m.hidden = !visited.has(m.dataset.been); });
    $$('[data-list-count="visited"]').forEach((c) => { c.textContent = visited.count() || ''; });
    if (drawer.open && listTab === 'visited') refreshSaved();
  });

  // Arrow keys move between the two list tabs.
  drawer.addEventListener('keydown', (e) => {
    const tab = e.target.closest('[data-list-tab]');
    if (!tab || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    listTab = LISTS[(LISTS.findIndex((l) => l.id === listTab) + 1) % LISTS.length].id;
    refreshSaved();
    $(`[data-list-tab="${listTab}"]`).focus();
  });

  return { closeAll: () => { close(menu); close(drawer); close(account); } };
};

/* ---- First-visit intro -------------------------------------------------
   Once per session, max ~1.6s, click/any key skips, never for reduced motion. */
export const playIntro = () => {
  const el = $('#intro');
  const seen = sessionStorage.getItem('bakul9:intro');
  if (seen || prefersReducedMotion()) { el.remove(); return; }
  sessionStorage.setItem('bakul9:intro', '1');
  el.innerHTML = html`<div class="intro-mark">${dssLogo('intro-emblem')}</div>`.toString();
  el.classList.add('is-playing');
  const finish = () => {
    el.classList.add('is-done');
    setTimeout(() => el.remove(), 900);
    window.removeEventListener('keydown', finish);
  };
  el.addEventListener('click', finish, { once: true });
  window.addEventListener('keydown', finish, { once: true });
  setTimeout(finish, 1700);
};

export { navigate };
