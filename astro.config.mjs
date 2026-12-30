import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://marianopadularrosa1.github.io';

export default defineConfig({
    site: SITE,
    i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
    build: { inlineStylesheets: 'always' },
    integrations: [
        sitemap({
            i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
            filter: (page) => !page.includes('/blog'),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
