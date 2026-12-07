import { defineConfig } from 'vite';

// SPA: Vite's dev and preview servers fall back to index.html for client routes.
// Static hosting needs the same fallback (see README).
export default defineConfig({
  build: { target: 'es2022', cssMinify: true },
});
