import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada propiedad vive en contenido/propiedades/<id>/propiedad.yaml
// junto con su carpeta fotos/. El <id> es el nombre de la carpeta y es la URL.

const textos = z.object({
  titulo: z.string().min(3),
  resumen: z.string().min(10),
  descripcion: z.string().min(10),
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

    recamaras: z.number().int().min(0).optional(),
    banos: z.number().min(0).optional(),
    m2_construccion: z.number().positive().optional(),
    m2_terreno: z.number().positive().optional(),
    estacionamientos: z.number().int().min(0).optional(),

    amenidades: z.array(z.string()).default([]),
    fotos: z.array(z.string()).min(1, 'Cada propiedad necesita al menos una foto'),
    publicada: z.coerce.date(),

    es: textos,
    en: textos,
  }),
});

export const collections = { propiedades };
