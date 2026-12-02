import { getCollection, type CollectionEntry } from 'astro:content';
import { sitio, anchosFoto } from '../config';
import { locale, t, tipos, amenidades, type Idioma } from './i18n';

export type Propiedad = CollectionEntry<'propiedades'>;

const pesoEstado = { disponible: 0, apartada: 1, vendida: 2, borrador: 3, oculta: 4 } as const;

/** Borradores: tienen página propia (sin índice) pero no salen en el listing, el JSON ni el sitemap. */
export async function propiedadesBorrador(): Promise<Propiedad[]> {
  return getCollection('propiedades', (p) => p.data.estado === 'borrador');
}

/** Todas las propiedades visibles, en el orden por defecto del listing. */
export async function propiedadesPublicas(): Promise<Propiedad[]> {
  const todas = await getCollection('propiedades', (p) => p.data.estado !== 'oculta' && p.data.estado !== 'borrador');
  return todas.sort((a, b) => {
    const e = pesoEstado[a.data.estado] - pesoEstado[b.data.estado];
    if (e !== 0) return e;
    if (a.data.destacada !== b.data.destacada) return a.data.destacada ? -1 : 1;
    return b.data.publicada.getTime() - a.data.publicada.getTime();
  });
}

export const urlPropiedad = (lang: Idioma, id: string) => `/${lang}/${id}/`;
export const urlAbsoluta = (ruta: string) => new URL(ruta, sitio.dominio).toString();

export const fotoUrl = (id: string, foto: string, ancho: number) => `/fotos/${id}/${foto}-${ancho}.webp`;
export const fotoOg = (id: string) => `/fotos/${id}/og.jpg`;
export const srcset = (id: string, foto: string) =>
  anchosFoto.map((w) => `${fotoUrl(id, foto, w)} ${w}w`).join(', ');

/** Precio convertido a pesos, solo para filtrar y ordenar. */
export function precioMXN(p: Propiedad): number | null {
  const { precio, moneda } = p.data;
  if (precio == null) return null;
  return moneda === 'USD' ? Math.round(precio * sitio.tipoCambioFiltro) : precio;
}

export function precioTexto(p: Propiedad, lang: Idioma): string {
  const { precio, moneda, precio_desde, operacion } = p.data;
  const tx = t[lang];
  if (precio == null) return tx.precioConsultar;
  const cifra = new Intl.NumberFormat(locale[lang], {
    style: 'currency',
    currency: moneda,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(precio);
  let texto = `${cifra} ${moneda}`;
  if (operacion === 'renta') texto += ` ${tx.renta}`;
  return precio_desde ? `${tx.desde} ${texto}` : texto;
}

export const nombreTipo = (tipo: string, lang: Idioma, forma: 0 | 1 | 2 = 0) =>
  tipos[tipo]?.[lang][forma] ?? tipo;

export const nombreAmenidad = (clave: string, lang: Idioma) =>
  amenidades[clave]?.[lang] ?? clave.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export const zonaSlug = (zona: string) =>
  zona
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Lugar que se muestra arriba del título: "Tulum, Aldea Zamá". */
export const lugar = (p: Propiedad) => [p.data.zona, p.data.desarrollo].filter(Boolean).join(', ');

/** Datos cortos de la tarjeta, sin repetir lo que no aplica (terrenos no llevan recámaras). */
export function datosCortos(p: Propiedad, lang: Idioma): string[] {
  const d = p.data;
  const tx = t[lang];
  const datos: string[] = [];
  if (d.tipo === 'terreno') {
    if (d.m2_terreno) datos.push(tx.m2Terreno(d.m2_terreno));
    return datos;
  }
  if (d.recamaras != null) datos.push(d.recamaras === 0 ? (lang === 'es' ? 'Estudio' : 'Studio') : tx.recamarasN(d.recamaras));
  if (d.banos != null) datos.push(tx.banosN(d.banos));
  if (d.m2_construccion) datos.push(`${d.m2_construccion.toLocaleString(locale[lang])} m²`);
  return datos;
}

/** Sello sobre la foto. Solo uno, el más importante. */
export function sello(p: Propiedad, lang: Idioma): string | null {
  const s = t[lang].sello;
  if (p.data.estado === 'vendida') return s.vendida;
  if (p.data.estado === 'apartada') return s.apartada;
  if (p.data.ejemplo) return s.ejemplo;
  if (p.data.etapa === 'preventa') return s.preventa;
  return null;
}

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

/** Divide la descripción en párrafos (línea en blanco = párrafo nuevo). */
export const parrafos = (texto: string) =>
  texto
    .split(/\n\s*\n/)
    .map((s) => s.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);
