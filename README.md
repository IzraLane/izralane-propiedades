# Izra Lane · Listing de propiedades

Sitio de propiedades de Izra Lane en **https://listings.izralane.com**, bilingüe (español / inglés).
Sitio estático hecho con [Astro](https://astro.build), publicado con GitHub Pages. Cada cambio que se sube a `main` se publica solo en uno o dos minutos.

## Cómo está organizado

```
contenido/propiedades/<id>/      ← UNA carpeta por propiedad (los datos)
    propiedad.yaml               ← ficha: precio, zona, textos ES/EN, estado...
    fotos/                       ← fotos ya optimizadas (las genera el script)
src/                             ← diseño y código del sitio (no contiene propiedades)
    config.ts                    ← teléfono, correo, dominio, modo previo, tipo de cambio
    lib/i18n.ts                  ← todos los textos de la interfaz y amenidades ES/EN
    pages/[lang]/index.astro     ← listing con buscador
    pages/[lang]/[id].astro      ← ficha de propiedad
    pages/api/propiedades.json.ts← inventario en JSON para n8n / WhatsApp / redes
scripts/
    nueva-propiedad.mjs          ← alta de propiedad: procesa fotos y crea la ficha
    copiar-fotos.mjs             ← prepara las fotos antes de construir
```

Los datos y el diseño están separados: se puede rehacer todo `src/` sin tocar ninguna propiedad.

## Subir una propiedad

1. Poner las fotos en una carpeta, nombradas en el orden deseado (la primera es la portada). Acepta JPG, PNG, WebP y HEIC de iPhone.
2. Correr:
   ```bash
   npm run nueva -- --nombre "tulum departamento aldea zama" --fotos /ruta/a/las/fotos
   ```
   Asigna la siguiente referencia (`IL-0005`…), crea `contenido/propiedades/il-0005-tulum-departamento-aldea-zama/`, optimiza las fotos (480/960/1600 px WebP + `og.jpg` para vista previa en WhatsApp) y les quita la ubicación GPS.
3. Completar `propiedad.yaml` y cambiar `estado: oculta` a `estado: disponible`.
4. `git add . && git commit -m "Alta IL-0005" && git push`

## Subir desde Google Drive

Para carpetas de desarrolladores compartidas "cualquiera con el enlace":

1. Crear `importar/<id>/propiedad.yaml` (la ficha completa, normalmente `estado: borrador`) y `importar/<id>/fotos.json` con los archivos de Drive en orden: `[{ "drive": "<id del archivo>", "nombre": "Fachada" }]`.
2. Subir a `main`. El flujo `importar-drive.yml` descarga las fotos dentro de GitHub, las procesa con `nueva-propiedad.mjs` (WebP, og.jpg, sin GPS), mueve la ficha a `contenido/propiedades/<id>/`, borra `importar/<id>/` y publica.
3. Los originales nunca entran al repositorio. Si un archivo es privado, se salta y el flujo lo reporta.
4. También acepta imágenes públicas de la página del desarrollador: en `fotos.json`, `{ "url": "https://...", "nombre": "Alberca" }` en lugar de `drive`. Se procesan igual.

**Borrador:** `estado: borrador` genera la ficha en su URL con un aviso arriba, sin índice de Google y fuera del listado, el sitemap y el JSON. Para publicarla, cambiar a `disponible`.

`estilo:` (`firma`, `completa`, `esencial`) fija el estilo de la ficha. En `esencial` con 10 fotos o más, el cuerpo lleva una rejilla de fotos (9 a la vista, el resto en el visor). Si no viene, se elige solo (ver abajo).

## Cambiar o dar de baja

- **Apartada / vendida:** cambiar `estado:` en su `propiedad.yaml`. Las vendidas siguen visibles con sello (sirven de prueba social); para retirarla, `estado: oculta`.
- **Cambiar fotos:** `npm run nueva -- --propiedad <id> --fotos /ruta`
- **Borrar del todo:** eliminar su carpeta.

## Campos de `propiedad.yaml`

| Campo | Valores |
|---|---|
| `estado` | `disponible`, `apartada`, `vendida`, `borrador`, `oculta` |
| `operacion` | `venta`, `renta` |
| `etapa` | `entrega-inmediata`, `preventa` (+ `entrega: "Diciembre 2027"`) |
| `tipo` | `departamento`, `casa`, `villa`, `penthouse`, `townhouse`, `estudio`, `terreno`, `local` |
| `precio` | número sin comas, o `null` para "Precio a consultar" |
| `moneda` | `MXN`, `USD` |
| `precio_desde` | `true` en preventas ("Desde $…") |
| `amenidades` | claves de `src/lib/i18n.ts` (alberca, rooftop, golf…). Una clave nueva se muestra tal cual; agregarla ahí para traducirla. |
| `recamaras_hasta`, `m2_construccion_hasta` | fin del rango en desarrollos ("2 a 3 recámaras") |
| `infonavit` | `true` = distintivo "Acepta Infonavit" y entra en ese filtro. No se listan viviendas de interés social. |
| `video` | enlace o ID de YouTube; sale en la portada |
| `recorrido_3d` | enlace de Matterport, Kuula, etc. |
| `mapa` | enlace de Google Maps |
| `coordenadas` | `{ lat, lng }` para ordenar por cercanía. Con `aproximada: true` (centro de la zona) el listado no muestra kilómetros de cerca |
| `promocion` | `{ es, en, vence }` solo si el desarrollador la confirmó. Con `vence` deja de mostrarse sola al pasar la fecha |
| `distancias` | `[{ lugar: { es, en }, tiempo: "10 min" }]` |
| `pagos` | `apartado`, `mantenimiento_m2` y `esquemas: [{ aplica, entrega, plan }]` |
| `renta` | solo en renta: `contrato_meses`, `meses_adelantados`, `deposito_meses` (calcula "Para mudarte"), `amueblado`, `mascotas`, `disponible`, y listas `incluye` / `propietario` / `inquilino` (quién paga qué). La negociación y precios mínimos NO van aquí. |
| `unidades` + `unidades_al` | lista de precios: `unidad`, `torre`, `recamaras`, `m2_interior`, `m2_exterior`, `m2_jardin`, `m2_total`, `precio`, `vista` (`golf`, `posterior`, `mar`…), `estado` |
| `es` / `en` | `titulo`, `resumen`, `descripcion` (párrafos cortos), `destacados` (frases cortas), `ubicacion`, `letra_chica` |
| `destacada` | `true` la pone primero |
| `ejemplo` | solo para las fichas de muestra |

El sitio no construye si falta un campo obligatorio o una foto: es intencional, así nada sale incompleto.

## La ficha

Base visual Aaron Kirman: portada grande, barra fija con estado, precio, recámaras y m², galería a un toque, agenda de recorrido (en persona o por videollamada, por WhatsApp) y tarjeta del asesor. Sin bloques de texto: la información va en módulos cortos con título, y **cada módulo aparece solo si la ficha trae datos para él**:

Lo esencial (cifras, precio por m² calculado) · Ubicación · La propiedad · Fotos · Recorrido 3D · Unidades disponibles (tabla filtrable por torre, recámaras, vista y precio) · Amenidades · Entrega y pagos · Entrégala amueblada. Si el cliente llega con una búsqueda, las unidades que encajan suben justo después de Lo esencial.

En el lateral: agenda de cita, tarjeta Izra Lane y, al final en letra pequeña, **Términos y condiciones** (campo `letra_chica`). La marca que da la cara siempre es Izra Lane; los mensajes de WhatsApp dicen "Hola Izra Lane".

**Citas:** videollamada = el cliente arma exactamente 3 opciones de día + hora (pueden ser días distintos); se detecta su zona horaria, se le muestra cada horario también en su hora, un resumen en vivo de día y horarios, y que el definitivo se confirma por WhatsApp. El mensaje sale con formato fijo (`Día`, `Mis 3 opciones ideales (hora de Cancún)` y una línea por opción `1) día (AAAA-MM-DD), hora · en mi hora (zona): hora`) que n8n puede leer. Visita en persona = solicitud por mensaje, sin calendario. Días y horarios en `citas` de `src/config.ts`.

| Estilo | Cómo se ve | Se elige solo cuando |
|---|---|---|
| `firma` | Portada a pantalla completa; el video de YouTube arranca solo y en silencio cuando la página ya cargó; galería editorial con todas las fotos | el precio llega a `umbralFirmaMXN` (en `src/config.ts`) y hay 12 fotos o más |
| `completa` | Portada compacta, índice fijo con los módulos presentes, botón "Ver video" | hay recorrido 3D, lista de unidades o esquema de pagos |
| `esencial` | Fotos arriba, precio junto al título, la carga más ligera | cualquier otro caso |

Búsqueda por unidad: en desarrollos con `unidades:`, los filtros de recámaras y presupuesto del listado se comparan contra cada unidad disponible. El desarrollo aparece si al menos una encaja; la tarjeta muestra cuántas encajan y desde cuánto, y la ficha abre con esas unidades marcadas y un aviso ("Queda 1 unidad con lo que buscas: 3-102").

Favoritos: el corazón guarda la referencia en el navegador, sin registro. En el listado, "Mis favoritos" filtra y ofrece mandarlos por WhatsApp.

Equivalencia en dólares: se muestra solo si `tipoCambioReferencia` en `src/config.ts` tiene valor y fecha.

## Reglas

- **El repositorio es público.** No poner en las fichas comisiones, datos del propietario, notas internas ni nada que no deba ver un cliente.
- No publicar rendimientos o plusvalías sin sustento.
- `modoPrevio: true` en `src/config.ts` mantiene el sitio fuera de Google. Pasar a `false` cuando estén las propiedades reales.

## Trabajar en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Inventario para automatizaciones

`https://listings.izralane.com/api/propiedades.json` lista las propiedades publicadas (sin ejemplos ni ocultas) con referencia, precio, URLs ES/EN y fotos. Lo pueden leer n8n, el bot de WhatsApp o la publicación en redes. El mensaje de WhatsApp de cada ficha incluye la referencia `IL-XXXX`.

## Publicación

- GitHub Actions (`.github/workflows/publicar.yml`) construye y publica en GitHub Pages en cada push a `main`.
- Dominio: `public/CNAME` → `listings.izralane.com`. DNS en Cloudflare (cuenta de Israel; los nameservers del dominio se cambiaron en HostGator, que es el registrador): registro CNAME `listings` → `izralane.github.io` en modo DNS only (nube gris).

## Límites conocidos

GitHub Pages admite hasta 1 GB por sitio. Con ~15 fotos por propiedad caben alrededor de 150–200 propiedades. Antes de llegar ahí, mover las fotos a un almacenamiento externo (por ejemplo Cloudflare R2) cambiando solo `fotoUrl` en `src/lib/propiedades.ts`.
