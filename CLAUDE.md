# Instrucciones para asistentes de IA

Lee `README.md` primero: explica la estructura, cómo dar de alta propiedades y cómo se publica.

- Propiedades: solo en `contenido/propiedades/<id>/`. Alta siempre con `npm run nueva` (optimiza fotos y quita GPS); nunca subir fotos sin procesar.
- Diseño: `src/`. Identidad Izra Lane: verde `#00463A`, Noto Serif Display (títulos) e Inter (texto). Estética editorial, minimalista, sin saturar.
- Textos de interfaz en `src/lib/i18n.ts`, siempre en español e inglés. En inglés se adapta, no se traduce literal.
- El repositorio es público: nada de comisiones, datos de propietarios o notas internas en las fichas.
- No inventar precios, disponibilidad ni rendimientos. Si falta un dato, preguntar.
- Antes de subir: `npm run build` debe terminar sin errores.
- Landing de marca (izralane.com, hoy vista previa en nuevapagina.izralane.com): carpeta `landing/`, proyecto Astro aparte publicado con Cloudflare Pages. Lee `landing/README.md`. Textos en `landing/src/lib/textos.ts`.
- INTERI (interidesign.com): carpeta `interi/`, otro proyecto Astro en Cloudflare Pages con paleta propia. Lee `interi/README.md`.
