// Optimiza las fotos de interi/fotos/ (originales, fuera del repo) a public/img/.
// Genera <nombre>-800.webp, -1600.webp y -2400.webp, sin metadatos (quita GPS).
// Si existe "portada", genera también public/img/og.jpg (1200×630) para redes.
// Uso: npm run fotos
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const origen = path.resolve('fotos');
const destino = path.resolve('public/img');
await mkdir(destino, { recursive: true });

const archivos = (await readdir(origen, { recursive: true })).filter((f) => /\.(jpe?g|png|webp|heic|tiff?)$/i.test(f));
if (!archivos.length) {
  console.log('No hay fotos en interi/fotos/.');
  process.exit(0);
}

for (const f of archivos) {
  const nombre = f.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9/]+/g, '-');
  await mkdir(path.join(destino, path.dirname(nombre)), { recursive: true });
  const base = sharp(path.join(origen, f)).rotate();
  for (const w of [800, 1600, 2400]) {
    const out = path.join(destino, `${nombre}-${w}.webp`);
    await base.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 1600 ? 72 : 78 }).toFile(out);
  }
  if (nombre === 'portada') {
    await base.clone().resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(path.join(destino, 'og.jpg'));
  }
  const kb = Math.round((await stat(path.join(destino, `${nombre}-1600.webp`))).size / 1024);
  console.log(`✓ ${nombre}  (1600 px: ${kb} KB)`);
}
