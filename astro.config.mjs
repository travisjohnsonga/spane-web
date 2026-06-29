// @ts-check
import { defineConfig } from 'astro/config';

// spane.app is an apex custom domain served by GitHub Pages.
// Because the site is served from the domain root (not a /repo subpath),
// `base` stays "/" and `site` is the canonical apex URL.
export default defineConfig({
  site: 'https://spane.app',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // GitHub Pages serves /foo/ -> /foo/index.html, so directory format
    // gives clean URLs (/features instead of /features.html).
    format: 'directory',
  },
});
