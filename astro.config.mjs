// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parse } from 'yaml';

// Los borradores tienen página propia pero no entran al sitemap.
const base = new URL('./contenido/propiedades/', import.meta.url);
const borradores = readdirSync(base, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/propiedad.yaml`, base)))
  .filter((d) => parse(readFileSync(new URL(`${d.name}/propiedad.yaml`, base), 'utf8'))?.estado === 'borrador')
  .map((d) => `/${d.name}/`);

export default defineConfig({
  site: 'https://listings.izralane.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-MX', en: 'en-US' } },
      filter: (page) => !page.includes('/api/') && !borradores.some((b) => page.endsWith(b)),
    }),
  ],
});
