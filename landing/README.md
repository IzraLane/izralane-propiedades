# Izra Lane · Landing de marca

Sitio de marca de Izra Lane. Hoy vive como vista previa en **https://nuevapagina.izralane.com** (fuera de Google). Cuando se apruebe, pasa a **izralane.com** y WordPress se retira.

Astro, estático, bilingüe (`/es/` y `/en/`, con detección del idioma). Mismo sistema visual que el listado. Peso al abrir ≈ 130 KB sin fotos (HTML 23 KB, CSS 18 KB, tipografías ≈ 90 KB).

## Qué hay en cada lugar

```
landing/
  src/config.ts        ← dominio, salidas (listado, interiorismo), WhatsApp, modo previo, fotos y video
  src/lib/textos.ts    ← TODOS los textos ES/EN, incluidos los perfiles y sus mensajes de WhatsApp
  src/lib/destacadas.ts← toma hasta 3 propiedades de ../contenido/propiedades (fotos servidas desde listings)
  src/pages/[lang]/index.astro ← la página
  src/lib/instagram.ts ← últimos reels (token en Cloudflare)
  public/img/, public/video/ ← material de la landing (WebP máx. 1600 px; MP4 ≈1–2 MB sin audio; hero-movil.mp4 = franja vertical para celular)
  public/_headers      ← caché y noindex (Cloudflare)
```

## Estructura (dic 2026)

Landing y listado son sitios independientes con menús distintos; los une el sistema de atrás.
La landing presenta la marca y solo tiene **tres salidas**: WhatsApp, el listado (listings.izralane.com) e interiorismo (interidesign.com).

Orden: portada con video (se abre sola si nadie baja en ~4 s) → banda → Detrás de Izra Lane (solo bienes raíces: dos fotos, un párrafo y las ciudades; cada ciudad abre el listado filtrado y, con mouse, cambia la foto a una propiedad de esa ciudad; las ciudades y sus fotos se ajustan en config.ts → ciudades) → propiedades destacadas (carrusel arrastrable; la tarjeta final "Ver todas" mide el doble) → reels de Instagram en polaroids → Diseño de interiores (la foto se abre desde una franja al bajar; frase del templo y propuesta de cortesía; lleva a interidesign.com) → "¿Qué te trae al Caribe?" + WhatsApp.

## Lo que conecta los sitios

- Cookies `il_perfil`, `il_idioma` e `il_campana` en `.izralane.com`: el listado puede leer qué eligió el visitante aquí.
- Al salir al listado o a interidesign.com el enlace lleva `perfil`, `lang` y `utm_*` (interidesign.com es otro dominio y no ve la cookie).
- Una campaña puede llegar con `?perfil=eeuu|vivir|invertir|propietario|vacaciones|retiro|extranjero` y `utm_campaign=...`.

## Instagram

- Al construir se leen los últimos reels con la variable `INSTAGRAM_TOKEN` (secreto en Cloudflare Pages → Settings → Variables and secrets): token de usuario del sistema de Meta, app "Izra Lane Web", que no caduca. Se consulta graph.facebook.com con el ID de la cuenta de Instagram (`INSTAGRAM_USER_ID`, por defecto el de izralane). Las miniaturas se descargan y optimizan; el video se abre en un visor sin salir de la página.
- Para que se actualice solo: n8n llama cada día al *deploy hook* de Cloudflare Pages (el token no se renueva).
- Sin token o si Instagram falla: fotos del listado en modo previo; la sección se oculta en producción. El motivo del fallo sale en el log del build (`[instagram] sin reels: ...`).

## Cómo funciona

- **Perfiles** ("¿Qué te trae al Caribe?"): cambian el texto y el mensaje de TODOS los botones de WhatsApp, que llega etiquetado. La elección se guarda en la cookie compartida.
- **Crédito Infonavit / hipotecario** solo aparece en español.
- **Propiedades seleccionadas**: disponibles o apartadas, primero las `destacada: true`. Las de ejemplo solo salen mientras `modoPrevio` es `true`. Si no hay ninguna, la sección no aparece.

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
5. Redirigir las páginas viejas de WordPress que tengan tráfico o enlaces (p. ej. `/terminos-y-condiciones/`) y redirigir `interiordesign.izralane.com` a interidesign.com.
