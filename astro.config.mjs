// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://wird-project.com',
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  server: { port: 4330 },
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true },
  },
  integrations: [
    react(),
    // The root only redirects to a language.
    sitemap({ filter: (page) => page !== 'https://wird-project.com/' }),
  ],
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: [],
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'IBM Plex Sans Arabic',
      cssVariable: '--font-plex-arabic',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['arabic'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Amiri',
      cssVariable: '--font-amiri',
      weights: [400],
      styles: ['normal'],
      subsets: ['arabic'],
    },
  ],
});
