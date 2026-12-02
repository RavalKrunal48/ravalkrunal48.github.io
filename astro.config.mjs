// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://ravalkrunal48.github.io',
  devToolbar: { enabled: false },
  // Keep links to pages of the previous (Jekyll) site working
  redirects: {
    '/publications': '/#publications',
    '/projects': '/#projects',
    '/cv': '/#experience',
    '/meetings': '/#talks',
    '/scientific meetings': '/#talks',
  },
});
