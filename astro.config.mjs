// @ts-check
import { defineConfig } from 'astro/config';

// TODO: confirm the production domain.
export default defineConfig({
  site: 'https://atlantics.am',
  i18n: {
    defaultLocale: 'hy',
    locales: ['hy', 'en', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
});
