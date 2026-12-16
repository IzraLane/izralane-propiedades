import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada propiedad vive en contenido/propiedades/<id>/propiedad.yaml
// junto con su carpeta fotos/. El <id> es el nombre de la carpeta y es la URL.

// Texto libre igual en ambos idiomas, o uno por idioma: { es: "...", en: "..." }
const local = z.union([z.string(), z.object({ es: z.string(), en: z.string() })]);

// Textos por idioma. La ficha los reparte en bloques cortos con título (nada de plasta de texto).
const textos = z.object({
  titulo: z.string().min(3),
  resumen: z.string().min(10), // una o dos frases: va bajo "La propiedad" y en la vista previa
  descripcion: z.string().min(10), // párrafos cortos separados por línea en blanco
  destacados: z.array(z.string()).default([]), // frases cortas: "Vista al hoyo 1 del campo de golf"
  ubicacion: z.string().optional(), // uno o dos párrafos sobre la zona
  letra_chica: z.array(z.string()).default([]), // condiciones, vigencia de precios, avisos
});

const unidad = z.object({
  unidad: z.string(),
  torre: z.string().optional(),
  recamaras: z.number().int().min(0).optional(),
  banos: z.number().min(0).optional(),
  m2_interior: z.number().positive().optional(),
  m2_exterior: z.number().positive().optional(),
  m2_jardin: z.number().positive().optional(),
  m2_total: z.number().positive().optional(),
  precio: z.number().positive().optional(),
  vista: z.string().optional(), // clave de src/lib/i18n.ts (vistas) o texto libre
  estado: z.enum(['disponible', 'apartada', 'vendida']).default('disponible'),
});

const propiedades = defineCollection({
  loader: glob({
    pattern: '*/propiedad.yaml',
    base: './contenido/propiedades',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    ref: z.string().regex(/^IL-\d{4}$/, 'La referencia debe tener el formato IL-0001'),
    // borrador = se ve solo con su enlace (sin listado, sin Google), para revisarla antes de publicar.
    estado: z.enum(['disponible', 'apartada', 'vendida', 'borrador', 'oculta']).default('disponible'),
    // Estilo de ficha propuesto: firma (muy lujo), completa (mucha información), esencial.
    estilo: z.enum(['firma', 'completa', 'esencial']).optional(),
    destacada: z.boolean().default(false),
    ejemplo: z.boolean().default(false),

    operacion: z.enum(['venta', 'renta']).default('venta'),
    etapa: z.enum(['entrega-inmediata', 'preventa']),
    // Texto libre o uno por idioma: { es: "Diciembre 2026", en: "December 2026" }
    entrega: z.union([z.string(), z.object({ es: z.string(), en: z.string() })]).optional(),

    tipo: z.enum(['departamento', 'casa', 'villa', 'penthouse', 'townhouse', 'estudio', 'terreno', 'local']),
    zona: z.string().min(2),
    desarrollo: z.string().optional(),

    precio: z.number().positive().nullable().optional(),
    moneda: z.enum(['MXN', 'USD']).default('MXN'),
    precio_desde: z.boolean().default(false),
    // Precio anterior real (lista previa del desarrollador) para mostrarlo tachado junto a una promoción. Nunca inventado.
    precio_anterior: z.number().positive().optional(),

    recamaras: z.number().int().min(0).optional(),
    banos: z.number().min(0).optional(),
    m2_construccion: z.number().positive().optional(),
    m2_terreno: z.number().positive().optional(),
    estacionamientos: z.number().int().min(0).optional(),

    // Hasta dónde llega el rango en desarrollos con varias unidades ("2 a 3 recámaras").
    recamaras_hasta: z.number().int().min(0).optional(),
    m2_construccion_hasta: z.number().positive().optional(),

    // Acepta crédito Infonavit (distintivo y filtro). No se listan viviendas de interés social.
    infonavit: z.boolean().default(false),
    // Formas de pago confirmadas con la fuente (no suponer). plazos = pagos o mensualidades directas con el desarrollador.
    financiamiento: z.array(z.enum(['contado', 'plazos', 'bancario', 'infonavit', 'fovissste', 'cofinavit'])).default([]),

    amenidades: z.array(z.string()).default([]),
    fotos: z.array(z.string()).min(1, 'Cada propiedad necesita al menos una foto'),

    // Módulos opcionales: cada uno aparece en la ficha solo si tiene datos.
    video: z.string().optional(), // enlace o ID de YouTube; sale en la portada
    recorrido_3d: z.string().url().optional(), // enlace de Matterport, Kuula, etc.
    mapa: z.string().url().optional(), // enlace de Google Maps
    // Para ordenar por cercanía. aproximada = centro de la zona, no el punto exacto del desarrollo.
    coordenadas: z.object({ lat: z.number(), lng: z.number(), aproximada: z.boolean().default(false) }).optional(),
    // Promoción o descuento confirmado con la fuente. Con "vence" deja de mostrarse sola al pasar la fecha.
    promocion: z.object({ es: z.string(), en: z.string(), vence: z.coerce.date().optional() }).optional(),
    distancias: z.array(z.object({ lugar: local, tiempo: local })).default([]),
    pagos: z
      .object({
        apartado: z.number().positive().optional(),
        mantenimiento_m2: z.number().positive().optional(),
        esquemas: z.array(z.object({ aplica: local, entrega: local.optional(), plan: local })).default([]),
      })
      .optional(),
    // Solo en renta: condiciones del contrato y quién paga qué. Cada lista sale en la ficha solo si trae datos.
    renta: z
      .object({
        plazo: z.enum(['largo', 'vacacional']).default('largo'),
        contrato_meses: z.number().int().positive().optional(),
        meses_adelantados: z.number().min(0).default(1), // meses de renta que se pagan al firmar
        deposito_meses: z.number().min(0).default(1), // meses de depósito en garantía
        amueblado: z.boolean().optional(),
        mascotas: z.boolean().optional(),
        disponible: local.optional(), // "Inmediata", "A partir de enero"
        incluye: z.array(local).default([]), // incluido en la renta
        propietario: z.array(local).default([]), // corre por cuenta del propietario
        inquilino: z.array(local).default([]), // corre por cuenta del inquilino
      })
      .optional(),
    unidades: z.array(unidad).default([]),
    unidades_al: z.coerce.date().optional(), // fecha de la lista de precios
    publicada: z.coerce.date(),

    es: textos,
    en: textos,
  }),
});

export const collections = { propiedades };
