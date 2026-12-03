#!/usr/bin/env node
// Fotos de la portada del listado en alta resolución (960, 1600 y 2400 px), desde los originales.
//
// importar/portada.json → [{ "clave": "portada-1", "drive": "<id>" | "url": "https://...",
//                            "recorte": [x0, y0, x1, y1] (opcional, fracciones de la zona que se conserva) }]
// Escribe public/portada/<clave>-<ancho>.webp (sin metadatos ni GPS) y borra el json.
// Corre dentro de GitHub Actions, como el importador de Drive.

import { readFile, mkdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const RAIZ = new URL('..', import.meta.url).pathname;
const LISTA = join(RAIZ, 'importar/portada.json');
const DESTINO = join(RAIZ, 'public/portada');
const ANCHOS = [960, 1600, 2400];

if (!(await stat(LISTA).catch(() => null))) {
  console.log('Sin fotos de portada que importar.');
  process.exit(0);
}

const lista = JSON.parse(await readFile(LISTA, 'utf8'));
await mkdir(DESTINO, { recursive: true });
let fallos = 0;

for (const f of lista) {
  const url = f.url ?? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(f.drive)}&export=download&confirm=t`;
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (izralane-listings portada)' } });
    const tipo = r.headers.get('content-type') ?? '';
    if (!r.ok || !tipo.startsWith('image/')) throw new Error(`HTTP ${r.status} ${tipo}`);
    let img = sharp(Buffer.from(await r.arrayBuffer()), { failOn: 'none', limitInputPixels: false }).rotate();
    const { width, height } = await img.metadata();
    if (f.recorte) {
      const [x0, y0, x1, y1] = f.recorte;
      img = img.extract({
        left: Math.round(x0 * width),
        top: Math.round(y0 * height),
        width: Math.round((x1 - x0) * width),
        height: Math.round((y1 - y0) * height),
      });
      img = sharp(await img.toBuffer());
    }
    for (const w of ANCHOS) {
      await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 })
        .toFile(join(DESTINO, `${f.clave}-${w}.webp`));
    }
    console.log(`✓ ${f.clave} (${width}×${height})`);
  } catch (e) {
    console.log(`✗ ${f.clave}: ${e.message}`);
    fallos++;
  }
}

if (fallos) process.exit(1);
await rm(LISTA);
