#!/usr/bin/env node
// Alta de una propiedad o carga de fotos nuevas.
//
// Nueva propiedad (asigna la siguiente referencia IL-XXXX):
//   npm run nueva -- --nombre "tulum departamento aldea zama" --fotos /ruta/a/fotos
//
// Reemplazar las fotos de una propiedad existente:
//   npm run nueva -- --propiedad il-0004-tulum-departamento-aldea-zama --fotos /ruta/a/fotos
//
// Las fotos se ordenan por nombre de archivo; la primera es la portada.
// Se rotan según el teléfono, se les quita la ubicación GPS y los metadatos,
// y se guardan en 480, 960 y 1600 px (WebP) más una imagen og.jpg de 1200x630
// para la vista previa en WhatsApp y redes.

import { readdir, readFile, writeFile, mkdir, rm, stat } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const RAIZ = new URL('..', import.meta.url).pathname;
const BASE = join(RAIZ, 'contenido/propiedades');
const ANCHOS = [480, 960, 1600];
const CALIDAD = 74;
const EXTENSIONES = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.tif', '.tiff', '.avif']);

const { values: args } = parseArgs({
  options: {
    nombre: { type: 'string' },
    propiedad: { type: 'string' },
    fotos: { type: 'string' },
    ref: { type: 'string' },
  },
});

if (!args.fotos || (!args.nombre && !args.propiedad)) {
  console.error('Uso:\n  npm run nueva -- --nombre "zona tipo desarrollo" --fotos <carpeta>\n  npm run nueva -- --propiedad <id> --fotos <carpeta>');
  process.exit(1);
}

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const existe = async (p) => !!(await stat(p).catch(() => null));

async function siguienteRef() {
  const carpetas = await readdir(BASE).catch(() => []);
  const nums = carpetas.map((c) => /^il-(\d{4})/.exec(c)?.[1]).filter(Boolean).map(Number);
  return `IL-${String((nums.length ? Math.max(...nums) : 0) + 1).padStart(4, '0')}`;
}

async function leerImagen(ruta) {
  const ext = extname(ruta).toLowerCase();
  if (ext === '.heic' || ext === '.heif') {
    const { default: convertir } = await import('heic-convert');
    return Buffer.from(await convertir({ buffer: await readFile(ruta), format: 'JPEG', quality: 0.95 }));
  }
  return readFile(ruta);
}

// --- Carpeta destino
let id;
let ref;
if (args.propiedad) {
  id = args.propiedad;
  if (!(await existe(join(BASE, id, 'propiedad.yaml')))) {
    console.error(`No existe la propiedad ${id}`);
    process.exit(1);
  }
} else {
  ref = args.ref ?? (await siguienteRef());
  id = `${ref.toLowerCase()}-${slug(args.nombre)}`;
  if (await existe(join(BASE, id))) {
    console.error(`Ya existe la carpeta ${id}`);
    process.exit(1);
  }
}

const dirFotos = join(BASE, id, 'fotos');
await rm(dirFotos, { recursive: true, force: true });
await mkdir(dirFotos, { recursive: true });

// --- Fotos de origen
const archivos = (await readdir(args.fotos))
  .filter((f) => EXTENSIONES.has(extname(f).toLowerCase()) && !f.startsWith('.'))
  .sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));

if (!archivos.length) {
  console.error('No encontré fotos en esa carpeta.');
  process.exit(1);
}

const nombres = [];
let bytes = 0;
for (const [i, archivo] of archivos.entries()) {
  const nombre = String(i + 1).padStart(2, '0');
  const entrada = await leerImagen(join(args.fotos, archivo));
  // .rotate() sin argumentos aplica la orientación del teléfono; sharp descarta
  // EXIF (incluida la ubicación GPS) al no pedir withMetadata().
  const base = sharp(entrada, { failOn: 'none' }).rotate();
  for (const w of ANCHOS) {
    const salida = join(dirFotos, `${nombre}-${w}.webp`);
    const info = await base
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: CALIDAD, effort: 5 })
      .toFile(salida);
    bytes += info.size;
  }
  if (i === 0) {
    const og = await base
      .clone()
      .resize(1200, 630, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(join(dirFotos, 'og.jpg'));
    bytes += og.size;
  }
  nombres.push(nombre);
  process.stdout.write(`  ${basename(archivo)} → ${nombre}\n`);
}

// --- Ficha
const ficha = join(BASE, id, 'propiedad.yaml');
if (args.propiedad) {
  const texto = await readFile(ficha, 'utf8');
  const nueva = texto.replace(/^fotos:.*$/m, `fotos: [${nombres.map((n) => `"${n}"`).join(', ')}]`);
  await writeFile(ficha, nueva);
} else {
  const hoy = new Date().toISOString().slice(0, 10);
  await writeFile(
    ficha,
    `# ${ref} · completar los campos marcados y borrar los que no apliquen
ref: ${ref}
estado: oculta            # disponible | apartada | vendida | oculta (oculta = no se publica)
destacada: false

operacion: venta          # venta | renta
etapa: entrega-inmediata  # entrega-inmediata | preventa
# entrega: "Diciembre 2027"   # solo preventa

tipo: departamento        # departamento | casa | villa | penthouse | townhouse | estudio | terreno | local
zona: COMPLETAR           # Tulum, Playa del Carmen, Puerto Aventuras, Cancún, Puerto Cancún, Mérida...
# desarrollo: "Nombre del desarrollo"

precio: null              # número sin comas; null = "Precio a consultar"
moneda: MXN               # MXN | USD
precio_desde: false       # true en preventas con lista de precios

# recamaras: 2
# banos: 2
# m2_construccion: 120
# m2_terreno: 300
# estacionamientos: 1

amenidades: []            # claves en src/lib/i18n.ts → amenidades (alberca, gimnasio, rooftop...)

fotos: [${nombres.map((n) => `"${n}"`).join(', ')}]
publicada: ${hoy}

es:
  titulo: COMPLETAR
  resumen: COMPLETAR
  descripcion: |
    COMPLETAR

en:
  titulo: COMPLETAR
  resumen: COMPLETAR
  descripcion: |
    COMPLETAR
`,
  );
}

console.log(`\n✓ ${id}: ${nombres.length} fotos, ${(bytes / 1024 / 1024).toFixed(1)} MB en total.`);
if (!args.propiedad) console.log(`  Completa contenido/propiedades/${id}/propiedad.yaml y cambia estado a "disponible".`);
