// Ajustes generales del sitio. Cambiar aquí, no en las páginas.

export const sitio = {
  dominio: 'https://listings.izralane.com',
  sitioPrincipal: 'https://izralane.com',
  marca: 'Izra Lane',
  asesor: 'Israel Ramírez',

  // WhatsApp en formato internacional, sin "+" ni espacios.
  whatsapp: '525554610277',
  telefonoVisible: '55 5461 0277',
  correo: 'israel.asesorinmobiliario@gmail.com',

  // true = el sitio no se indexa en Google (noindex + robots.txt cerrado).
  // Cambiar a false cuando estén publicadas las propiedades reales.
  modoPrevio: false,

  // Portada del listado: fotos que alternan arriba del buscador (carpeta de la propiedad + nombre de foto).
  // Solo se muestran las de propiedades publicadas; si ninguna lo está, se usan las primeras del listado.
  portadaListing: [
    { propiedad: 'il-0005-playa-del-carmen-corasol-punta-laguna', foto: '02' },
    { propiedad: 'il-0009-tulum-sanam-private-community', foto: '01' },
    { propiedad: 'il-0006-playa-del-carmen-corasol-la-escondida', foto: '02' },
  ],

  // Solo se usa para que el filtro de presupuesto compare propiedades en USD y MXN.
  // No se muestra al visitante. Actualizar de vez en cuando.
  tipoCambioFiltro: 18,

  // Equivalencia en la otra moneda que se MUESTRA en la ficha ("≈ US$385,000").
  // null = no se muestra. Poner el tipo de cambio de referencia y su fecha, y actualizarlo.
  tipoCambioReferencia: null as null | { valor: number; fecha: string },

  // Estilo de ficha automático (si la ficha no trae `estilo:`): Firma cuando el precio en pesos
  // llega a este umbral y hay al menos 12 fotos. null = nunca se elige Firma solo.
  umbralFirmaMXN: null as null | number,

  // Citas que el cliente solicita desde la ficha (hora de Cancún). POR CONFIRMAR con Israel.
  citas: {
    zona: 'America/Cancun',
    diasAdelante: 10, // cuántos días se ofrecen, empezando mañana
    diasSemana: [1, 2, 3, 4, 5, 6], // 0 = domingo … 6 = sábado
    franjas: {
      manana: ['9:00', '10:00', '11:00', '12:00'],
      tarde: ['13:00', '14:00', '15:00', '16:00', '17:00'],
      noche: ['18:00', '19:00', '20:00'],
    } as Record<string, string[]>,
  },
};

// Ancho de cada versión de foto que genera scripts/nueva-propiedad.mjs
export const anchosFoto = [480, 960, 1600] as const;
