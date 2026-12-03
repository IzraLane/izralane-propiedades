# INTERI · Design & Architecture

Landing de INTERI (interidesign.com), estudio de interiorismo hermano de Izra Lane. Astro estático, bilingüe (`/es/`, `/en/`), publicado con Cloudflare Pages.

- Textos: `src/lib/textos.ts` (español primero; el inglés se adapta).
- Ajustes, fotos y proyectos: `src/config.ts`. Fotos en `public/img/` (WebP, máx. 1600 px).
- Logo vectorizado: `src/interi-logo.svg` (completo) y `src/interi-wordmark.svg` (solo INTERI). Usan `currentColor`, así que toman el color del texto.
- Paleta propia: marfil `#F4F0EA`, piedra `#E8E1D6`, arena `#CDBFAE`, espresso `#2B2420`, acento bronce `#9A6B4F`. El verde Izra `#00463A` solo en micro detalles (foco de teclado, punto del pie).
- Catálogo: se pide por WhatsApp o por correo (mensaje y asunto ya escritos).

## Cloudflare Pages

| Ajuste | Valor |
|---|---|
| Rama | `main` |
| Directorio raíz | `interi` |
| Comando | `npm run build` |
| Salida | `dist` |
| Build watch paths | `interi/*` |
| Dominios | `interidesign.com`, `www.interidesign.com` |

## Antes de quitar el modo previo
1. Fotos reales de proyectos en `sitio.proyectos` y portada.
2. `modoPrevio: false` en `src/config.ts` y borrar el bloque `X-Robots-Tag` de `public/_headers`.
3. Correo propio (hola@interidesign.com) en `sitio.correo`.
