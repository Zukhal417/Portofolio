// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://asazukhal.me',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Halaman yang punya pasangan /en/ dapat tag hreflang otomatis di sitemap.
      i18n: { defaultLocale: 'id', locales: { id: 'id', en: 'en' } },
    }),
  ],
});
