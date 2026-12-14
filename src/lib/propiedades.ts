import { getCollection, type CollectionEntry } from 'astro:content';
import { sitio, anchosFoto } from '../config';
import { locale, t, tipos, amenidades, vistas, type Idioma } from './i18n';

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
  const n = (v: number) => v.toLocaleString(locale[lang]);
  if (d.recamaras_hasta != null && d.recamaras != null && d.recamaras_hasta > d.recamaras)
    datos.push(`${tx.rango(String(d.recamaras), String(d.recamaras_hasta))} ${lang === 'es' ? 'recámaras' : 'bedrooms'}`);
  else if (d.recamaras != null) datos.push(d.recamaras === 0 ? (lang === 'es' ? 'Estudio' : 'Studio') : tx.recamarasN(d.recamaras));
  if (d.banos != null) datos.push(tx.banosN(d.banos));
  if (d.m2_construccion && d.m2_construccion_hasta && d.m2_construccion_hasta > d.m2_construccion)
    datos.push(`${tx.rango(n(d.m2_construccion), n(d.m2_construccion_hasta))} m²`);
  else if (d.m2_construccion) datos.push(`${n(d.m2_construccion)} m²`);
  return datos;
}

/** Sello sobre la foto. Solo uno, el más importante. */
export function sello(p: Propiedad, lang: Idioma): string | null {
  const s = t[lang].sello;
  if (p.data.estado === 'vendida') return p.data.operacion === 'renta' ? s.rentada : s.vendida;
  if (p.data.estado === 'apartada') return s.apartada;
  if (p.data.ejemplo) return s.ejemplo;
  if (p.data.operacion === 'renta') return s.renta;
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

// ---------- Ayudantes de la ficha ----------

type Local = string | { es: string; en: string };
/** Texto que puede venir igual para ambos idiomas o uno por idioma. */
export const textoLocal = (v: Local | undefined, lang: Idioma) => (v == null ? '' : typeof v === 'string' ? v : v[lang]);

/** Cantidad con símbolo y moneda: "$6,940,000 MXN". */
export function dinero(cifra: number, moneda: 'MXN' | 'USD', lang: Idioma, decimales = 0): string {
  const f = new Intl.NumberFormat(locale[lang], {
    style: 'currency',
    currency: moneda,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: decimales,
    minimumFractionDigits: decimales,
  }).format(cifra);
  return `${f} ${moneda}`;
}

/** Equivalencia aproximada en la otra moneda, solo si hay tipo de cambio de referencia en config. */
export function equivalencia(p: Propiedad, lang: Idioma): string | null {
  const ref = sitio.tipoCambioReferencia;
  const { precio, moneda } = p.data;
  if (!ref || precio == null) return null;
  const otra = moneda === 'MXN' ? 'USD' : 'MXN';
  const cifra = moneda === 'MXN' ? precio / ref.valor : precio * ref.valor;
  const redondeo = otra === 'USD' ? 1000 : 10000;
  return t[lang].equivalencia(dinero(Math.round(cifra / redondeo) * redondeo, otra, lang), ref.fecha);
}

export const nombreVista = (clave: string, lang: Idioma) => vistas[clave]?.[lang] ?? clave;

export const fechaLarga = (fecha: Date, lang: Idioma) =>
  new Intl.DateTimeFormat(locale[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(fecha);

/** ID de YouTube a partir de un enlace (watch, youtu.be, shorts, embed) o del ID suelto. */
export function youtubeId(v: string | undefined): string | null {
  if (!v) return null;
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/** Unidades que siguen a la venta. */
export const unidadesDisponibles = (p: Propiedad) => p.data.unidades.filter((u) => u.estado !== 'vendida');

/**
 * Precio por m² calculado con los datos de la ficha.
 * Con lista de unidades: el menor precio por m² construido (interior + terraza) entre las disponibles ("desde").
 * Sin lista: precio entre m² de construcción (o de terreno si es terreno).
 */
export function precioPorM2(p: Propiedad): { cifra: number; desde: boolean } | null {
  const d = p.data;
  if (d.operacion === 'renta') return null;
  // m² construidos de la unidad: interior + terraza; el jardín no cuenta como construcción.
  const construidos = (u: (typeof d.unidades)[number]) =>
    u.m2_interior ? u.m2_interior + (u.m2_exterior ?? 0) : (u.m2_total ?? 0);
  const unidades = unidadesDisponibles(p).filter((u) => u.precio && construidos(u) > 0);
  if (unidades.length) {
    const cifras = unidades.map((u) => u.precio! / construidos(u));
    return { cifra: Math.round(Math.min(...cifras)), desde: unidades.length > 1 };
  }
  if (d.precio == null) return null;
  const m2 = d.tipo === 'terreno' ? d.m2_terreno : (d.m2_construccion ?? d.m2_terreno);
  if (!m2) return null;
  return { cifra: Math.round(d.precio / m2), desde: d.precio_desde };
}

/** "2 a 3" o "2" según haya rango. */
export function rangoTexto(a: number | undefined, b: number | undefined, lang: Idioma, fmt: (n: number) => string = String) {
  if (a == null) return null;
  if (b == null || b === a) return fmt(a);
  return t[lang].rango(fmt(a), fmt(b));
}

export type Estilo = 'firma' | 'completa' | 'esencial';
/** Estilo de ficha: el que trae la ficha o el que le toca por su material. */
export function estiloDe(p: Propiedad): Estilo {
  const d = p.data;
  if (d.estilo) return d.estilo;
  const precio = precioMXN(p);
  if (sitio.umbralFirmaMXN != null && precio != null && precio >= sitio.umbralFirmaMXN && d.fotos.length >= 12) return 'firma';
  if (d.recorrido_3d || d.unidades.length || d.pagos) return 'completa';
  return 'esencial';
}

/**
 * Opciones que el buscador compara: una por unidad disponible [recámaras, precio en pesos].
 * Sin lista de unidades, la propiedad cuenta como una sola opción; si trae rango de recámaras
 * ("2 a 3"), cuenta como tal con su precio desde.
 * Así un desarrollo aparece si AL MENOS una unidad cumple lo que pidió el cliente.
 */
export function opcionesBusqueda(p: Propiedad): [number | null, number | null][] {
  const d = p.data;
  const aMXN = (v: number | undefined | null) => (v == null ? null : d.moneda === 'USD' ? Math.round(v * sitio.tipoCambioFiltro) : v);
  const unidades = unidadesDisponibles(p).filter((u) => u.estado === 'disponible');
  if (unidades.length) return unidades.map((u) => [u.recamaras ?? d.recamaras ?? null, aMXN(u.precio ?? d.precio)]);
  const rec = d.tipo === 'terreno' ? null : (d.recamaras_hasta ?? d.recamaras ?? null);
  return [[rec, precioMXN(p)]];
}

/** Renta: lo que se paga al firmar (meses adelantados + depósito). null si no es renta o no hay precio. */
export function pagoInicialRenta(p: Propiedad): { total: number; adelantados: number; deposito: number } | null {
  const d = p.data;
  if (d.operacion !== 'renta' || d.precio == null) return null;
  const adelantados = d.renta?.meses_adelantados ?? 1;
  const deposito = d.renta?.deposito_meses ?? 1;
  return { total: d.precio * (adelantados + deposito), adelantados, deposito };
}

export type FormaPago = 'contado' | 'plazos' | 'bancario' | 'infonavit' | 'fovissste' | 'cofinavit';
const ordenPago: FormaPago[] = ['plazos', 'bancario', 'infonavit', 'fovissste', 'cofinavit', 'contado'];
/** Formas de pago de la ficha (incluye `infonavit: true` de fichas anteriores), en orden de interés. */
export function formasPago(p: Propiedad): FormaPago[] {
  const set = new Set<FormaPago>(p.data.financiamiento as FormaPago[]);
  if (p.data.infonavit) set.add('infonavit');
  return ordenPago.filter((f) => set.has(f));
}
