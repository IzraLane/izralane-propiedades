// Copia las fotos ya optimizadas de cada propiedad a public/fotos/<id>/
// para que el sitio las sirva. Corre solo antes de `dev` y `build`.
// También avisa si una propiedad menciona fotos que no existen.

import { readdir, readFile, rm, mkdir, copyFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

const RAIZ = new URL('..', import.meta.url).pathname;
const ORIGEN = join(RAIZ, 'contenido/propiedades');
const DESTINO = join(RAIZ, 'public/fotos');
const ANCHOS = [480, 960, 1600];

await rm(DESTINO, { recursive: true, force: true });
await mkdir(DESTINO, { recursive: true });

const carpetas = (await readdir(ORIGEN, { withFileTypes: true })).filter((d) => d.isDirectory());
let errores = 0;
let copiadas = 0;

for (const { name: id } of carpetas) {
  const ficha = join(ORIGEN, id, 'propiedad.yaml');
  const fotos = join(ORIGEN, id, 'fotos');
  try {
    await stat(ficha);
  } catch {
    continue;
  }
  const datos = parse(await readFile(ficha, 'utf8')) ?? {};
  if (datos.estado === 'oculta') continue;

  const esperadas = [...(datos.fotos ?? []).flatMap((f) => ANCHOS.map((w) => `${f}-${w}.webp`)), 'og.jpg'];
  await mkdir(join(DESTINO, id), { recursive: true });
  for (const archivo of esperadas) {
    try {
      await copyFile(join(fotos, archivo), join(DESTINO, id, archivo));
      copiadas++;
    } catch {
      console.error(`✗ ${id}: falta fotos/${archivo}`);
      errores++;
    }
  }
}

if (errores) {
  console.error(`\n${errores} foto(s) faltantes. Revisa la lista "fotos" de cada propiedad.yaml.`);
  process.exit(1);
}
console.log(`Fotos listas: ${copiadas} archivos de ${carpetas.length} propiedades.`);
