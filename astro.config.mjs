// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alters.si',
  integrations: [sitemap()],
  // One page: inline the CSS instead of a render-blocking request.
  build: { inlineStylesheets: 'always' },
});
