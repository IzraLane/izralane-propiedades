# INTERI · Interior Design Studio

Landing de INTERI (interidesign.com), estudio de interiorismo hermano de Izra Lane. Astro estático, bilingüe (`/es/`, `/en/`), publicado con Cloudflare Pages.

- Portada híbrida (rama `interi-hibrida`): abre con la apertura de la variante B — pantalla negra con INTERIOR → INTERI (`src/interior-intro.svg`); al bajar, la foto se abre desde el centro como puerta, la marca baja a su lugar a todo el ancho y aparece la portada de la C; al seguir bajando, la marca viaja a la cabecera. El logo de la cabecera toma el lugar exacto de INTERI al terminar la animación (`.hero__ancla`), así que es la misma marca la que viaja. Lógica en `marcaApertura()` de `src/lib/movimiento.ts`; se activa con `<Base apertura>`.
- Diseño variante C "Casa" (referencia de movimiento: casamomo.at), primero celular; textos cortos en modo venta (invitan a pedir información, no lo explican todo). Portada en capítulos y el fondo cambia de color en cada uno (`data-tono`: noche, hueso, arena, selva, barro): foto a sangre con la marca INTERI a todo el ancho que viaja hasta el logo de la cabecera al bajar → manifiesto que se enciende palabra por palabra con fotos en cápsula → foto que se abre desde una ventana mientras la frase se separa → servicios en filas grandes (en escritorio una foto sigue al cursor; en celular la fila del centro se enciende) → proceso de 8 pasos con la escena fija (llamada → prepropuesta por videollamada → apartado → visita → fabricación → entregas → liquidación → entrega final; un paso sin foto conserva la anterior) → materiales en cinta que se acelera con el scroll → «¿Te gustaría ver el book completo?» con botón a WhatsApp → ciudades que se deslizan → cierre → pie color barro con la marca corriendo. Letras que ruedan en botones y enlaces (`src/components/Rodar.astro`). Movimiento en `src/lib/movimiento.ts` (Lenis + un solo bucle rAF; respeta "reducir movimiento").
- Textos de la portada: `textos.inicio` en `src/lib/textos.ts` (español e inglés propios, no traducidos). Cápsulas de detalle: `public/img/det-*.webp` (recortes de las fotos de ambiente).
- Textos: `src/lib/textos.ts` (español primero; el inglés se adapta).
- Ajustes, fotos, ediciones y proyectos: `src/config.ts`. Fichas de proyecto en `/es/proyectos/<slug>/`.
- Fotos: original en `interi/fotos/<nombre>.jpg` (fuera de git) → `npm run fotos` → `public/img/<nombre>-{800,1600,2400}.webp` sin metadatos. En `config.ts` se escribe solo `<nombre>`.
- Imágenes generadas con IA: solo ambiente y ediciones. Proyectos, antes/después y la foto de Israel, siempre reales.
- Logo vectorizado: `src/interi-logo.svg` (completo) y `src/interi-wordmark.svg` (solo INTERI). Usan `currentColor`, así que toman el color del texto.
- Paleta: hueso `#F1EBE1`, arena `#DED2BF`, noche `#13110E`, selva `#1D261D`, barro `#8F5435`, crema `#F3EAD9`. Tipografía Instrument Serif (títulos y marca) + Instrument Sans. El verde Izra `#00463A` solo en micro detalles (foco de teclado, punto del pie).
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
