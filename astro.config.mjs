// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: confirm the production domain.
export default defineConfig({
  site: 'https://atlantics.am',
  i18n: {
    defaultLocale: 'hy',
    locales: ['hy', 'en', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'hy', locales: { hy: 'hy-AM', en: 'en', ru: 'ru' } },
    }),
  ],
});
