import { defineConfig } from 'vite';

// SPA: Vite's dev and preview servers fall back to index.html for client routes.
// Static hosting needs the same fallback (see README).
// BASE: the folder the app is served from on a shared host (default: the root).
export default defineConfig({
  base: process.env.BASE || '/',
  build: { target: 'es2022', cssMinify: true },
});
