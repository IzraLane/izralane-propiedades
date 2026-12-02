# Izra Lane · Landing de marca

Sitio de marca de Izra Lane. Hoy vive como vista previa en **https://nuevapagina.izralane.com** (fuera de Google). Cuando se apruebe, pasa a **izralane.com** y WordPress se retira.

Astro, estático, bilingüe (`/es/` y `/en/`, con detección del idioma). Mismo sistema visual que el listado. Peso al abrir ≈ 130 KB sin fotos (HTML 23 KB, CSS 18 KB, tipografías ≈ 90 KB).

## Qué hay en cada lugar

```
landing/
  src/config.ts        ← dominio, WhatsApp, correo, modo previo, fotos de portada, zonas
  src/lib/textos.ts    ← TODOS los textos ES/EN, incluidos los perfiles y sus mensajes de WhatsApp
  src/lib/destacadas.ts← toma hasta 3 propiedades de ../contenido/propiedades (fotos servidas desde listings)
  src/pages/[lang]/index.astro ← la página
  public/img/          ← fotos de la landing (crear; WebP, máx. 1600 px)
  public/_headers      ← caché y noindex (Cloudflare)
```

## Cómo funciona

- **Perfiles** ("¿Qué te trae al Caribe?"): cambian el texto y el mensaje de WhatsApp, que llega etiquetado. La elección se recuerda y la usan también los botones generales de WhatsApp. Una campaña puede llegar con el perfil ya elegido: `?perfil=eeuu`, `vivir`, `invertir`, `propietario` (en inglés: `extranjero` en lugar de `eeuu`).
- **Crédito Infonavit / hipotecario** solo aparece en español.
- **Propiedades seleccionadas**: disponibles o apartadas, primero las `destacada: true`. Las de ejemplo solo salen mientras `modoPrevio` es `true`. Si no hay ninguna, la sección no aparece.
- **Zonas** enlazan al listado filtrado (`?zona=<slug>`).

## Publicación (Cloudflare Pages)

Proyecto de Cloudflare Pages conectado a este repositorio:

| Ajuste | Valor |
|---|---|
| Rama de producción | `main` |
| Directorio raíz | `landing` |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| Rutas a vigilar (Build watch paths) | `landing/*`, `contenido/*` |

El listado sigue en GitHub Pages; `publicar.yml` ignora `landing/**`.

## Pasar a producción (izralane.com)

1. `src/config.ts`: `dominio: 'https://izralane.com'` y `modoPrevio: false`.
2. `public/_headers`: borrar el bloque `X-Robots-Tag: noindex`.
3. Cloudflare Pages → Custom domains → agregar `izralane.com` y `www.izralane.com` (reemplaza los registros que hoy apuntan a HostGator).
4. **No tocar** MX, SPF, DKIM ni `mail`: el correo sigue en HostGator.
5. Redirigir las páginas viejas de WordPress que tengan tráfico o enlaces (p. ej. `/terminos-y-condiciones/`) y decidir qué pasa con `interiordesign.izralane.com`.
