// Ciudades de "Detrás de Izra Lane": cada una lleva al listado ya filtrado por su zona.
// Se calcula al construir con el inventario real del repositorio: si una ciudad no tiene propiedades publicadas,
// su fila invita a escribir por WhatsApp en lugar de mandar a un listado vacío.

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parse } from 'yaml';
import { sitio } from '../config';
import type { Idioma } from './textos';

const base = new URL('../contenido/propiedades/', `file://${process.cwd()}/`);

// Mismo slug que usa el listado en su filtro de zona (src/lib/propiedades.ts → zonaSlug).
const slug = (zona: string) =>
  zona.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export interface Ciudad {
  nombre: string;
  slug: string;
  hay: boolean; // tiene propiedades publicadas
  href: string; // listado filtrado (si hay) o '' (la página arma el WhatsApp)
  foto: string | null;
  srcset: string;
  mini: string | null;
}

interface Prop {
  id: string;
  zona?: string;
  estado?: string;
  ejemplo?: boolean;
  destacada?: boolean;
  fotos?: string[];
}

export function ciudades(lang: Idioma): Ciudad[] {
  const props: Prop[] = existsSync(base)
    ? readdirSync(base, { withFileTypes: true })
        .filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/propiedad.yaml`, base)))
        .map((d) => ({ id: d.name, ...parse(readFileSync(new URL(`${d.name}/propiedad.yaml`, base), 'utf8')) }))
    : [];
  const publicada = (p: Prop) => (p.estado === 'disponible' || p.estado === 'apartada') && !p.ejemplo && !!p.fotos?.length;

  return sitio.ciudades.map((c) => {
    const s = slug(c.nombre);
    const enZona = props.filter((p) => p.zona && slug(p.zona) === s && publicada(p));
    // Foto elegida en config (si esa propiedad sigue publicada); si no, la primera propiedad de la zona.
    let id: string | undefined;
    let foto: string | undefined;
    if (c.foto) {
      const [pid, f] = c.foto.split('/');
      if (enZona.some((p) => p.id === pid)) [id, foto] = [pid, f];
    }
    if (!id && enZona.length) {
      const p = [...enZona].sort((a, b) => Number(!!b.destacada) - Number(!!a.destacada))[0];
      [id, foto] = [p.id, p.fotos![0]];
    }
    const ruta = (w: number) => `${sitio.listings}/fotos/${id}/${foto}-${w}.webp`;
    return {
      nombre: c.nombre,
      slug: s,
      hay: enZona.length > 0,
      href: enZona.length ? `${sitio.listings}/${lang}/?zona=${s}` : '',
      foto: id ? ruta(960) : null,
      srcset: id ? `${ruta(960)} 960w, ${ruta(1600)} 1600w` : '',
      mini: id ? ruta(480) : null,
    };
  });
}
