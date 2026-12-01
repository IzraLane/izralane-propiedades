import type { APIRoute } from 'astro';
import { sitio } from '../config';

export const GET: APIRoute = () => {
  const cuerpo = sitio.modoPrevio
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${sitio.dominio}/sitemap-index.xml\n`;
  return new Response(cuerpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
