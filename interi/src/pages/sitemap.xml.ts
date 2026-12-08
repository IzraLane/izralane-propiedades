import { sitio } from '../config';
import { paginas } from '../lib/paginas';

type Rutas = { es: string; en: string };
const igual = (r: string): Rutas => ({ es: r, en: r });

export const GET = () => {
  const rutas: Rutas[] = [
    igual(''),
    ...paginas.map((p) => ({ es: `${p.slug.es}/`, en: `${p.slug.en}/` })),
    ...sitio.proyectos.map((p) => igual(`proyectos/${p.slug}/`)),
  ];
  const urls = rutas
    .flatMap((r) =>
      (['es', 'en'] as const).map(
        (l) =>
          `<url><loc>${sitio.dominio}/${l}/${r[l]}</loc>` +
          (['es', 'en'] as const).map((h) => `<xhtml:link rel="alternate" hreflang="${h}" href="${sitio.dominio}/${h}/${r[h]}"/>`).join('') +
          `<xhtml:link rel="alternate" hreflang="x-default" href="${sitio.dominio}/es/${r.es}"/>` +
          `</url>`,
      ),
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
