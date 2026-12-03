#!/usr/bin/env node
// Importa propiedades preparadas en importar/<id>/ con fotos tomadas de Google Drive.
//
// Cada carpeta importar/<id>/ trae:
//   propiedad.yaml  → la ficha ya escrita (normalmente estado: borrador)
//   fotos.json      → [{ "drive": "<id del archivo en Drive>", "nombre": "Exterior" }, ...] en el orden deseado
//                     (o { "url": "https://..." } para imágenes públicas de la página del desarrollador)
//
// Corre dentro de GitHub Actions (allí sí hay acceso a Drive). Por cada propiedad:
//   1. descarga las fotos (solo archivos compartidos "cualquiera con el enlace"),
//   2. mueve la ficha a contenido/propiedades/<id>/,
//   3. procesa las fotos con nueva-propiedad.mjs (WebP en 3 tamaños, og.jpg, sin GPS ni metadatos),
//   4. borra importar/<id>/. Los originales nunca se suben al repositorio.

import { readdir, readFile, writeFile, mkdir, rm, rename, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const RAIZ = new URL('..', import.meta.url).pathname;
const IMPORTAR = join(RAIZ, 'importar');
const BASE = join(RAIZ, 'contenido/propiedades');

const existe = async (p) => !!(await stat(p).catch(() => null));
const extension = (tipo) =>
  ({ 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/heic': '.heic', 'image/tiff': '.tif' })[tipo] ?? null;

// Cada entrada de fotos.json trae { drive: "<id>" } (Google Drive) o { url: "https://..." } (página del desarrollador).
async function descargar(f, destinoSinExt) {
  const url = f.url ?? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(f.drive)}&export=download&confirm=t`;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (izralane-listings importador)' } });
      const tipo = (r.headers.get('content-type') ?? '').split(';')[0].trim();
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const ext = extension(tipo);
      if (!ext) throw new Error(`no es imagen (${tipo || 'sin tipo'}); ¿el archivo es privado?`);
      const datos = Buffer.from(await r.arrayBuffer());
      await writeFile(destinoSinExt + ext, datos);
      return datos.length;
    } catch (e) {
      if (intento === 3) throw e;
      await new Promise((ok) => setTimeout(ok, 2000 * intento));
    }
  }
}

const carpetas = (await readdir(IMPORTAR, { withFileTypes: true }).catch(() => [])).filter((d) => d.isDirectory());  // portada.json lo atiende scripts/portada.mjs
if (!carpetas.length) {
  console.log('Nada que importar.');
  process.exit(0);
}

let fallos = 0;
for (const { name: id } of carpetas) {
  const origen = join(IMPORTAR, id);
  const lista = JSON.parse(await readFile(join(origen, 'fotos.json'), 'utf8'));
  const tmp = join(tmpdir(), 'importar', id);
  await rm(tmp, { recursive: true, force: true });
  await mkdir(tmp, { recursive: true });

  console.log(`\n▸ ${id}: ${lista.length} fotos en la lista`);
  let ok = 0;
  for (const [i, f] of lista.entries()) {
    const nombre = `${String(i + 1).padStart(2, '0')}`;
    try {
      const bytes = await descargar(f, join(tmp, nombre));
      ok++;
      console.log(`  ✓ ${nombre} ${f.nombre ?? f.drive ?? f.url} (${(bytes / 1024 / 1024).toFixed(1)} MB)`);
    } catch (e) {
      console.log(`  ✗ ${nombre} ${f.nombre ?? f.drive ?? f.url}: ${e.message}`);
    }
  }
  if (!ok) {
    console.error(`✗ ${id}: no se pudo descargar ninguna foto; se queda en importar/ para revisarla.`);
    fallos++;
    continue;
  }

  const destino = join(BASE, id);
  if (await existe(join(destino, 'propiedad.yaml'))) {
    console.log(`  La ficha ya existía: solo se reemplazan las fotos.`);
  } else {
    await mkdir(destino, { recursive: true });
    await rename(join(origen, 'propiedad.yaml'), join(destino, 'propiedad.yaml'));
  }
  execFileSync('node', [join(RAIZ, 'scripts/nueva-propiedad.mjs'), '--propiedad', id, '--fotos', tmp], { stdio: 'inherit' });
  await rm(origen, { recursive: true, force: true });
  await rm(tmp, { recursive: true, force: true });
  console.log(`✓ ${id}: ${ok} de ${lista.length} fotos importadas.`);
}

if (fallos) process.exit(1);
