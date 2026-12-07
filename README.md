# Microsites

One repository, one folder per site under `apps/`. Each app has its own
`package.json`, Vite config and `dist/`, and deploys on its own.

| App | Folder | Lives on |
|---|---|---|
| Bakul 9 | `apps/bakul9` | a page inside djisamsoe.id |
| A Wave | `apps/awave` | a page inside amild.id |

## Run

```bash
npm install              # once, at the repo root (npm workspaces)
npm run dev:bakul9       # or: npm run dev -w apps/bakul9
npm run build:bakul9
npm run dev:awave        # A Wave
npm run build:awave
```

## Deploy

Create one site per app on the host (Vercel, Netlify, and so on) from this
repository and set its root directory to the app's folder, for example
`apps/bakul9`. Give each site its own domain or subdomain. Every app is a
single-page app, so the host must rewrite unknown paths to `/index.html`
(see the app's README).
