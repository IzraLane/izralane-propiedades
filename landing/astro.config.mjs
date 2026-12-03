// @ts-check
import { defineConfig } from 'astro/config';

// El dominio vive en src/config.ts (sitio.dominio). Al pasar a producción cambiarlo allí.
export default defineConfig({
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Miniaturas de Instagram: se descargan y optimizan al construir (las URL de Instagram caducan).
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.cdninstagram.com' },
      { protocol: 'https', hostname: '**.fbcdn.net' },
    ],
  },
});
