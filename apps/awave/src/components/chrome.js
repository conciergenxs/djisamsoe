import { html, $, $$ } from '../lib/dom.js';
import { awaveIcon } from './brand.js';

/**
 * amild.id chrome, copied from the parent site: header (desktop and mobile),
 * Menu and profile dropdowns, mobile full-screen menu and bottom nav, footer,
 * the Install App tab and the health warning (PHW). The account shown is a
 * stand-in until the page runs inside amild.id's session.
 *
 * Pitch build: every parent link stays in place (hover and focus work) but a
 * click goes nowhere, as on Bakul 9. Home and Why Not are the exceptions:
 * they open our own copies of those amild.id pages (public/amild/), and A
 * Wave sits in the nav as the page the visitor is on.
 */

const AM = 'https://amild.id';
const C = '/chrome/';
export const USER = { name: 'Andi', points: '1.250', tier: 'Bronze' };

const chev = html`<svg class="am-chev" viewBox="0 0 20 21" width="20" height="20" aria-hidden="true"><path d="M15.8 8 10 13.8 4.2 8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrowCircle = html`<span class="am-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" width="14" height="14"><path d="m8 5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
const close = html`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const burger = html`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;

export const HOME = '/amild/index.html';
export const WHY_NOT = '/amild/why-not/index.html';
/* A Wave's nav mark: the A-Wave sticker cut down to its waves and A. */
const waveIcon = awaveIcon('am-wave-ic');

/* A Wave sits after Why Not and is the active item. On phones it takes
   Ajak Teman's place in the tab bar, and Ajak Teman moves into the Menu. */
const NAV = [
  { label: 'Home', href: HOME, icon: 'home-off.svg' },
  { label: 'Go Ahead Music', href: `${AM}/community-hub`, icon: 'nav-gam.png' },
  { label: 'Why Not', href: WHY_NOT, icon: 'nav-whynot.png' },
  { label: 'A Wave', href: '/', active: true },
  { label: 'Ajak Teman', href: `${AM}/mgm`, icon: 'nav-ajak.png' },
];
const AJAK = { label: 'Ajak Teman', sub: 'Ajak teman dan dapatkan poin', href: `${AM}/mgm` };
const MENU = [
  { label: 'Tentang AMILD.ID', sub: 'Cari tahu tentang AMILD.ID', href: `${AM}/about/br` },
  { label: 'Event', sub: 'Temukan berbagai acara seru buat lo', href: `${AM}/events` },
  { label: 'Trending Content', sub: 'Lihat konten inspiratif yang sedang naik daun di sini!', href: `${AM}/br/popular-konten` },
  { label: 'Engagement', sub: 'Ikuti semua tantangan Amild.id di sini!', href: `${AM}/br/games` },
];
const FOOT = [
  ['Syarat & Ketentuan', `${AM}/syarat-ketentuan/br`],
  ['Kebijakan Privasi', 'https://www.pmiprivacy.com/indonesia/id/consumer/'],
  ['Perihal Merokok', 'https://www.sampoerna.com/resources/docs/default-source/market_pages_smoke_and_health/health-effects-of-smoking-id.pdf'],
  ['Pengaturan Akun', `${AM}/profil/pengaturan-akun/br`],
  ['Bantuan', `${AM}/help/br`],
  ['Pemberitahuan Kuki', `${AM}/br`],
  ['Sitemap', `${AM}/sitemap/br`],
];

const menuList = (phone = false) => html`<ul class="am-menu-list">${(phone ? [AJAK, ...MENU] : MENU).map((m) => html`
  <li><a href="${m.href}" data-external><span><b>${m.label}</b><small>${m.sub}</small></span>${arrowCircle}</a></li>`)}</ul>`;

/* Clicks on links that leave for amild.id do nothing (capture phase, so it
   runs before the router). Our own pages, Home and Why Not included, open. */
let held = false;
const holdParentLinks = () => {
  if (held) return; held = true;
  const hold = (e) => {
    const a = e.target.closest('a[href]');
    if (!a || !a.closest('#am-header, #am-footer, #am-fixed')) return;
    if (new URL(a.href, location.href).origin === location.origin) return;
    e.preventDefault();
  };
  document.addEventListener('click', hold, true);
  document.addEventListener('auxclick', hold, true);
};

export const renderHeader = () => {
  holdParentLinks();
  $('#am-header').innerHTML = html`
  <div class="am-bar">
    <a class="am-logo" href="${HOME}" data-external aria-label="Amild.id, ke beranda"><img src="${C}logo.png" alt="" width="36" height="36" /></a>
    <nav class="am-nav" aria-label="Menu utama">
      ${NAV.map((n) => (n.active
        ? html`<a class="is-active" href="${n.href}" aria-current="page">${waveIcon}${n.label}</a>`
        : html`<a href="${n.href}" data-external><img src="${C}${n.icon}" alt="" width="24" height="24" />${n.label}</a>`))}
      <div class="am-pop">
        <button type="button" class="am-nav-btn" aria-expanded="false" aria-controls="am-menu"><img src="${C}nav-menu.svg" alt="" width="24" height="24" />Menu ${chev}</button>
        <div class="am-drop" id="am-menu" hidden>${menuList()}</div>
      </div>
    </nav>
    <div class="am-right">
      <a class="am-icon-btn" href="${AM}/notifications" data-external aria-label="Notifikasi"><img src="${C}bell.png" alt="" width="24" height="24" /></a>
      <div class="am-pop am-user-wrap">
        <button type="button" class="am-user" aria-expanded="false" aria-controls="am-profile">
          <span class="am-av"><img src="${C}avatar.svg" alt="" width="30" height="30" /></span>
          <span class="am-hi">Hi, <b>${USER.name}!</b></span>
          <i class="am-sep" aria-hidden="true"></i>
          <span class="am-pt"><img src="${C}poin.png" alt="" width="20" height="20" />${USER.points} Poin</span>
          <span class="am-pt"><img src="${C}bronze.png" alt="" width="20" height="20" />${USER.tier}</span>
          ${chev}
        </button>
        <div class="am-profile" id="am-profile" hidden>
          <dl class="am-stats">
            <div><dt>Poin Lo Hari Ini</dt><dd>0 Poin</dd></div>
            <div><dt>Tantangan Ajak Teman</dt><dd>+0 Teman</dd></div>
          </dl>
          <div class="am-profile-btns">
            <a href="${AM}/br?open=true" data-external>Daily Check-in</a>
            <a href="${AM}/profil/br" data-external>Edit Profile</a>
          </div>
        </div>
      </div>
      <button type="button" class="am-burger" aria-expanded="false" aria-controls="am-sheet" aria-label="Buka menu">${burger}</button>
    </div>
  </div>
  <div class="am-sheet" id="am-sheet" hidden>
    <div class="am-sheet-head"><h2>Menu</h2><button type="button" class="am-sheet-close" aria-label="Tutup menu">${close}</button></div>
    ${menuList(true)}
    <a class="am-logout" href="${AM}/br" data-external>Keluar</a>
    <ul class="am-sheet-links">${FOOT.map(([l, h]) => html`<li><a href="${h}" data-external>${l}</a></li>`)}</ul>
  </div>`;

  // Dropdowns: one open at a time; Escape or a click outside closes.
  const pops = $$('.am-pop > button');
  const closeAll = (except) => pops.forEach((b) => { if (b !== except) { b.setAttribute('aria-expanded', 'false'); $(`#${b.getAttribute('aria-controls')}`).hidden = true; } });
  pops.forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    closeAll(b);
    b.setAttribute('aria-expanded', String(open));
    $(`#${b.getAttribute('aria-controls')}`).hidden = !open;
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.am-pop')) closeAll(); });

  const sheet = $('#am-sheet');
  const burgerBtn = $('.am-burger');
  const setSheet = (open) => {
    sheet.hidden = !open;
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('sheet-open', open);
    if (open) $('.am-sheet-close').focus(); else burgerBtn.focus();
  };
  burgerBtn.addEventListener('click', () => setSheet(true));
  $('.am-sheet-close').addEventListener('click', () => setSheet(false));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!sheet.hidden) setSheet(false);
    closeAll();
  });
};

export const renderFooter = () => {
  $('#am-footer').innerHTML = html`
  <ul class="am-foot-links">${FOOT.map(([l, h]) => html`<li><a href="${h}" data-external>${l}</a></li>`)}</ul>
  <p class="am-copy">©2026 Amild.id Website ini ditujukan untuk perokok dewasa berusia 21+ dan berdomisili di Indonesia.</p>`;
};

export const renderFixed = () => {
  $('#am-fixed').innerHTML = html`
  <nav class="am-tabbar" aria-label="Menu utama">
    <a href="${HOME}" data-external><img src="${C}home-off.svg" alt="" width="28" height="28" />Home</a>
    <a href="${WHY_NOT}" data-external><img src="${C}nav-whynot.png" alt="" width="28" height="28" />Why Not</a>
    <a class="am-tab-gam" href="${AM}/community-hub" data-external aria-label="Go Ahead Music"><img src="${C}nav-gam.png" alt="" width="62" height="91" /></a>
    <a class="is-active" href="/" aria-current="page">${waveIcon}A Wave</a>
    <a href="${AM}/profil/br" data-external><img class="am-tab-av" src="${C}avatar.svg" alt="" width="28" height="28" />Profile</a>
  </nav>
  <div class="am-install" data-open="false">
    <button type="button" class="am-install-toggle" aria-expanded="false" aria-label="Lihat tawaran install app">${chev}</button>
    <div class="am-install-panel">
      <img src="${C}install-icon-desktop.png" alt="" width="80" height="64" />
      <p>Install the App to Your Desktop Now and Earn an Extra +1000 Points!</p>
      <a class="am-install-cta" href="${AM}/br" data-external>Add to home</a>
    </div>
  </div>
  <div class="am-phw" role="img" aria-label="Peringatan: Karena merokok, saya terkena kanker tenggorokan. Layanan berhenti merokok (0800-177-6565). Dilarang menjual dan memberi kepada orang di bawah usia 21 tahun dan perempuan hamil.">
    <picture><source media="(max-width: 767px)" srcset="${C}phw-mobile.png" /><img src="${C}phw-desktop.png" alt="" /></picture>
  </div>`;

  const box = $('.am-install');
  $('.am-install-toggle').addEventListener('click', (e) => {
    const open = box.dataset.open !== 'true';
    box.dataset.open = String(open);
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
};
