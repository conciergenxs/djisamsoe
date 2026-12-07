# A Wave

Podcasts and playlists from three channels (A Wave Mild, A Wave A Volution,
A Wave Prima), built as a page inside amild.id. Vite and vanilla JS, no framework.

## Run

From the repo root:

```bash
npm install
npm run dev:awave      # http://localhost:5173
npm run build:awave    # output in apps/awave/dist
```

## Pages

| Path | What |
|---|---|
| `/` | Welcome and FM dial, Explore the Channels, New on A Wave, Continue Listening |
| `/mild`, `/a-volution`, `/prima` | Channel intro led by a question, then the Podcasts and Playlists tabs (`?tab=playlists`) |

A Volution adds topic filters for earlier episodes (`?topic=label`) and groups
playlists by mood, with a play button on every track.

It is a single-page app: the host must rewrite unknown paths to `/index.html`.

## Where things are

- `src/data/awave.js`: channels, episodes, playlists and tracks. Swap this for the CMS feed.
- `src/lib/player.js`: listening state. The last item and position are kept in
  `localStorage` (`awave:last`); "Continue Listening" only shows when that exists.
  Playback advances a clock for now. Wire an `<audio>` element here when the
  audio files are ready; the buttons, player bar and resume already follow this state.
- `src/components/chrome.js`: the amild.id header, menus, footer, mobile tab bar,
  Install App tab and health warning, copied from the parent site. The account
  shown ("Andi", 1.250 Poin) is a stand-in until the page runs inside the amild.id session.
- `src/components/dial.js`: the FM dial. A native range input drives it, so it
  works with touch and keyboard (arrow keys jump between stations).

Fonts are Oswald and Roboto, as on amild.id. Photos are Unsplash stand-ins.
