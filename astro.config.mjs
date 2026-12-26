import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import sitemap from '@astrojs/sitemap';

import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://charlesdegraeuwe.com',
  adapter: vercel(),
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/blog'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
    // late-discovered deps 504 in dev and never re-optimize, leaving islands unhydrated
    optimizeDeps: {
      include: ['clsx', 'tailwind-merge'],
    },
  }
});