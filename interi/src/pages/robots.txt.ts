import { sitio } from '../config';

export const GET = () =>
  new Response(
    sitio.modoPrevio ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${sitio.dominio}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
