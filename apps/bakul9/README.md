# Bakul 9: microsite panduan kuliner

Frontend preview of the Bakul 9 culinary guide. All places, people, prices, quotes and assessments are **fictional placeholder data**. The site says so in the footer and on every listing, profile and story page.

## Run

From the repository root (npm workspaces):

```bash
npm install               # once, at the root
npm run dev:bakul9        # http://localhost:5173
npm run build:bakul9      # static output in apps/bakul9/dist/
npm run preview -w apps/bakul9
```

Vite is the only dependency. There is no framework: the site uses vanilla ES modules, a small History API router and string templates.

### Deploying

This is a single-page app with client-side routes (`/panduan`, `/tempat/:slug`, and so on). Static hosting must rewrite unknown paths to `/index.html`. Examples: Netlify `_redirects` → `/* /index.html 200`; Vercel → a `rewrites` entry to `/index.html`; nginx → `try_files $uri /index.html;`.

## Structure

```
src/
  main.js               route table, global chrome, motion hooks
  lib/
    router.js           History API router, View Transitions, scroll + focus management
    motion.js           reveal-on-scroll, parallax, stacked panels (all off under reduced motion)
    image.js            responsive <img> from the media library (Unsplash CDN srcset)
    dom.js              escaped `html` template tag, a11y announcer
    format.js           Rupiah / date formatting per EYD V, search normalisation
  services/api.js       ← the only data access point (async, mock latency)
  store/saved.js        "Tersimpan" (wishlist) store, localStorage
  data/
    standards.js        3 levels, 9 criteria, 3 dining collections
    restaurants.js      9 illustrative restaurants
    stories.js          Cerita dari Dapur pillars (tentative) + stories
    help.js             FAQ, Ketentuan & Privasi (program rules marked pending)
    media.json          photo library: Unsplash source + photo page for credit
  components/           graphics (emblem, stars, ubin, icons), cards, chrome
  pages/                one module per route, each exporting render(ctx)
  styles/               tokens → base → layout → components → pages
```

### Backend integration

Pages never import `data/` directly. Replace the bodies in `src/services/api.js` with `fetch` calls that return the same shapes and everything else keeps working. `store/saved.js` has `read`/`write` functions to swap for an account API.

### Content pillars

The structure document marks Cerita dari Dapur as tentative. Pillars live in `PILLARS` (`src/data/stories.js`). The listing page builds its sections and topic filters from that array, so a pillar can be added, renamed or removed without touching page code.

## Sitemap → routes

| Structure doc | Route |
|---|---|
| Homepage (Hero, Mau Makan Sama Siapa?, Cerita dari Dapur, Wishlist) | `/` (Wishlist is the "Tersimpan" section; the drawer also opens from the Masuk dialog and the mobile menu) |
| Restaurant Discovery | `/panduan` (search, city → area, cuisine, price band, occasion; state is kept in the URL) |
| Dining Collections | `/koleksi/keluarga`, `/koleksi/berdua`, `/koleksi/sendiri` |
| Restaurant Profile & Review | `/tempat/:slug` |
| Content Listing / Story Detail | `/cerita`, `/cerita/:slug` |
| About Us (Arti Label, Kriteria Kurasi, Proses Ulasan) | `/tentang#arti-label`, `#kriteria`, `#proses` |
| FAQ & Bantuan / Ketentuan & Privasi | `/bantuan`, `/ketentuan` |

## Placeholders (not functional)

- **Voucher makan**: opens a sample voucher dialog with an explicit "belum terhubung" note. No redemption.
- **Video**: the video story shows a poster. Pressing play states that the video has not been uploaded yet.
- **Akun, poin, penukaran, pengiriman, event pass, pedoman komunitas**: listed as the structure doc requires. Answers are marked "Menunggu ketentuan program" because no rules were supplied.
- **Tersimpan** is stored per browser (localStorage), not per account.
- **Masuk** opens a dialog that says accounts are not available yet and links to Tersimpan.
- **Header search** sends the query to `/panduan?q=…`, where filtering happens.

## Design system notes

- **Parent site**: Bakul 9 is a page inside djisamsoe.id, so it follows the parent site. Headlines are Magallanes in capitals (Adobe Fonts project `kvi3zif`; the project must list every domain the site runs on), everything else Libre Franklin (Google Fonts), colours are djisamsoe.id's (page `#110c02`, gold `#dfb95e` / `#b7946b`, CTA gradient `#654d2c → #dfd59a → #654d2c`), and the header, footer, phone tab bar, health-warning bar, logo and favicon match djisamsoe.id. The logo (`public/images/dss/logo-*.png`) was cut from the parent site's app icon and the warning picture (`public/images/dss/peringatan.jpg`) from a screenshot, because the originals could not be downloaded; swap in the official files from the brand team before launch.
- **Colour**: warm blacks and one gold accent. The gold gradient is reserved for the emblem, the level stars and the numeral 9.
- **Graphic language**: the emblem is a {9/4} star, one unbroken line through 9 points, like a bamboo strand woven around a bakul rim, inside the starburst ring from the moodboard. The *anyaman* twill texture marks active states. The *ubin* tile band is generated from the moodboard's geometric grid.
- **Rating**: levels are shown as 1, 2 or 3 nine-point stars. The 9 criteria appear as a 3 × 3 woven mat with written notes only. No numeric scores or thresholds exist, because none were defined.
- **Motion**: reveal on scroll (masked word rise, image wipe), light parallax, sticky stacked panels on the homepage, a shared-image View Transition from card to profile, and a once-per-session intro of about 1.6s that can be skipped. All of it is disabled under `prefers-reduced-motion`. There is no scroll hijacking and no custom cursor.

## Photography

The preview uses Unsplash photos under the Unsplash License, served through the Unsplash CDN with responsive `srcset`. Credits are listed at `/ketentuan#kredit-foto`. The photos do not depict the fictional places named on the site. Replace them with commissioned photography before launch.
