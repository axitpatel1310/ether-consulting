import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: replace with your real domain (used for canonical + hreflang URLs)
  site: 'https://example.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false }, // English at "/", German at "/de/"
  },
});
