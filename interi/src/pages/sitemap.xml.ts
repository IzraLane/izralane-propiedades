import { sitio } from '../config';

export const GET = () => {
  const rutas = ['', ...sitio.proyectos.map((p) => `proyectos/${p.slug}/`)];
  const urls = rutas
    .flatMap((r) =>
      ['es', 'en'].map(
        (l) =>
          `<url><loc>${sitio.dominio}/${l}/${r}</loc>` +
          ['es', 'en'].map((h) => `<xhtml:link rel="alternate" hreflang="${h}" href="${sitio.dominio}/${h}/${r}"/>`).join('') +
          `</url>`,
      ),
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
