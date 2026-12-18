// Lee las propiedades del mismo repositorio (../contenido/propiedades) al construir.
// Las fotos se sirven desde listings.izralane.com, así que la landing no las duplica.
// Solo entran disponibles/apartadas; las de ejemplo solo mientras la landing está en modo previo.

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parse } from 'yaml';
import { sitio } from '../config';
import type { Idioma } from './textos';

// process.cwd() = carpeta landing/ (local y en Cloudflare). import.meta.url no sirve: el código se empaqueta.
const base = new URL('../contenido/propiedades/', `file://${process.cwd()}/`);

export interface Destacada {
  url: string;
  foto: string;
  srcset: string;
  titulo: string;
  lugar: string;
  precio: string | null;
  desde: boolean;
  ejemplo: boolean;
}

export function destacadas(lang: Idioma, max = 5): Destacada[] {
  if (!existsSync(base)) return [];
  const peso: Record<string, number> = { disponible: 0, apartada: 1 };
  return readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/propiedad.yaml`, base)))
    .map((d) => ({ id: d.name, ...parse(readFileSync(new URL(`${d.name}/propiedad.yaml`, base), 'utf8')) }))
    .filter((p) => p.estado in peso && (sitio.modoPrevio || !p.ejemplo) && p.fotos?.length)
    .sort(
      (a, b) =>
        peso[a.estado] - peso[b.estado] ||
        Number(!!b.destacada) - Number(!!a.destacada) ||
        Number(!!a.ejemplo) - Number(!!b.ejemplo) ||
        (b.precio ?? 0) - (a.precio ?? 0),
    )
    // Variedad: primero una por zona (las marcadas como destacadas y las de mayor precio van antes);
    // si faltan, se completa con las demás en el mismo orden.
    .reduce((lista: any[], p, _i, todas) => {
      if (lista.length) return lista;
      const zonas = new Set<string>();
      const unicas = todas.filter((x) => (zonas.has(x.zona) ? false : (zonas.add(x.zona), true)));
      return [...unicas, ...todas.filter((x) => !unicas.includes(x))];
    }, [])
    .slice(0, max)
    .map((p) => {
      const foto = p.fotos[0];
      const ruta = (w: number) => `${sitio.listings}/fotos/${p.id}/${foto}-${w}.webp`;
      const precio =
        p.precio == null
          ? null
          : `${new Intl.NumberFormat(lang === 'es' ? 'es-MX' : 'en-US', { style: 'currency', currency: p.moneda, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(p.precio)} ${p.moneda}`;
      return {
        url: `${sitio.listings}/${lang}/${p.id}/`,
        foto: ruta(960),
        srcset: [480, 960].map((w) => `${ruta(w)} ${w}w`).join(', '),
        titulo: p[lang]?.titulo ?? p.es?.titulo ?? p.id,
        lugar: p.zona ?? '',
        precio,
        desde: !!p.precio_desde,
        ejemplo: !!p.ejemplo,
      };
    });
}
