// @ts-check
import { defineConfig } from 'astro/config';

// El dominio vive en src/config.ts (sitio.dominio). Al pasar a producción cambiarlo allí.
export default defineConfig({
  trailingSlash: 'always',
  build: { format: 'directory' },
});
