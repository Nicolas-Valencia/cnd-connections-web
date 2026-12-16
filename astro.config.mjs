// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio supuesto: confirmar con Nicolás (ver src/data/site.ts).
export default defineConfig({
  site: 'https://cndconnections.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
