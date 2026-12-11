// Convierte el texto de un reel (o el título de una propiedad) en un titular corto para el pie de la polaroid.
// Quita emojis, hashtags, menciones y enlaces; se queda con la primera frase; si aún es largo, corta en una
// pausa natural (coma, dos puntos, guion) o entre palabras, nunca a media palabra ni después de "de", "la", etc.

const SUELTAS = /\s+(de|del|la|las|el|los|en|y|o|a|al|con|para|por|que|un|una|unos|unas|tu|tus|su|sus|mi|mis|frente|sobre|entre|sin|the|a|an|of|to|in|on|and|or|for|with|your|my|at)$/i;

const LUGARES = ['Playa del Carmen', 'Riviera Maya', 'Puerto Morelos', 'Puerto Aventuras', 'Puerto Cancún', 'Tulum', 'Cancún', 'Mérida', 'Yucatán', 'Quintana Roo', 'Caribe', 'México', 'Bacalar', 'Sisal', 'Progreso', 'Corasol', 'Izra Lane'];

export function titular(texto: string, max = 54): string {
  let t = String(texto ?? '')
    .split(/\n\s*\n|\n/)[0]
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[#@][\p{L}\p{N}_.]+/gu, '')
    .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Texto en MAYÚSCULAS → tipo oración (se lee mejor en cursiva).
  const letras = t.replace(/[^\p{L}]/gu, '');
  if (letras.length > 8 && letras === letras.toUpperCase()) {
    t = t.toLowerCase().replace(/^([^\p{L}]*)(\p{L})/u, (_, a, b) => a + b.toUpperCase());
    for (const lugar of LUGARES) t = t.replace(new RegExp(`(?<![\\p{L}])${lugar.toLowerCase()}(?![\\p{L}])`, 'gu'), lugar);
  }

  // Primera frase, si tiene cuerpo suficiente.
  const frase = t.match(/^.+?[.!?…](?=\s|$)/u)?.[0];
  if (frase && frase.length >= 14) t = frase;
  t = t.replace(/\.{3}$/, '…');
  if (t.length <= max) return t.replace(/[.,;:]$/, '');

  // Pausa natural dentro del límite.
  const pausas = [...t.slice(0, max + 1).matchAll(/[,:;]\s|\s[—–-]\s/g)].map((m) => m.index!).filter((i) => i >= 18);
  let corto = pausas.length ? t.slice(0, pausas[pausas.length - 1]) : '';

  // Si no hay pausa, por palabras completas.
  if (!corto) {
    for (const w of t.split(' ')) {
      if (`${corto} ${w}`.trim().length > max - 1) break;
      corto = `${corto} ${w}`.trim();
    }
  }
  while (SUELTAS.test(corto)) corto = corto.replace(SUELTAS, '');
  return `${corto}…`;
}
