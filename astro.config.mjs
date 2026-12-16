// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // A <username>.github.io repo serves from the domain root, so no `base` is needed.
  // If you add a custom domain later: put a CNAME file in public/ and change `site`.
  site: 'https://sandonjacobs.github.io',
  integrations: [sitemap()],
  // Astro 7 defaults to 'jsx', which drops whitespace between inline elements.
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
