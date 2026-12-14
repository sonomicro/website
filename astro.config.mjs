import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sonomicro.com',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'is',
    locales: ['is', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/thanks'),
      i18n: { defaultLocale: 'is', locales: { is: 'is-IS', en: 'en-GB' } },
    }),
  ],
});
