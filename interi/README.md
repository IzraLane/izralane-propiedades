# INTERI · Design & Architecture

Landing de INTERI (interidesign.com), estudio de interiorismo hermano de Izra Lane. Astro estático, bilingüe (`/es/`, `/en/`), publicado con Cloudflare Pages.

- Diseño "Galería" (referencia: casamomo.at): portada fija con zoom, frase que se ilumina, imagen que crece, columnas con parallax y cambio de tono al bajar. Movimiento en `src/lib/movimiento.ts` (Lenis + un bucle rAF; respeta "reducir movimiento").
- Textos: `src/lib/textos.ts` (español primero; el inglés se adapta).
- Ajustes, fotos, ediciones y proyectos: `src/config.ts`. Fichas de proyecto en `/es/proyectos/<slug>/`.
- Fotos: original en `interi/fotos/<nombre>.jpg` (fuera de git) → `npm run fotos` → `public/img/<nombre>-{800,1600,2400}.webp` sin metadatos. En `config.ts` se escribe solo `<nombre>`.
- Imágenes generadas con IA: solo ambiente y ediciones. Proyectos, antes/después y la foto de Israel, siempre reales.
- Logo vectorizado: `src/interi-logo.svg` (completo) y `src/interi-wordmark.svg` (solo INTERI). Usan `currentColor`, así que toman el color del texto.
- Paleta: blanco, arena `#EFE7DB`, noche `#1B1612`, tinta `#221C18`, acento tabaco `#7A4E2D`. Tipografía Jost + Cormorant Garamond cursiva. El verde Izra `#00463A` solo en micro detalles (foco de teclado, punto del pie).
- Páginas de servicio y ciudad (SEO): contenido en `src/lib/paginas.ts`, plantilla `src/pages/[lang]/[pagina].astro`. Cada página tiene URL propia por idioma (`/es/amueblado-de-departamentos-tulum/` ↔ `/en/furniture-package-tulum/`), FAQ, datos estructurados (Service, FAQPage, Breadcrumb) y entra sola al sitemap y al pie. Sin precios ni plazos inventados.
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
