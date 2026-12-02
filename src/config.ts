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
  modoPrevio: true,

  // Solo se usa para que el filtro de presupuesto compare propiedades en USD y MXN.
  // No se muestra al visitante. Actualizar de vez en cuando.
  tipoCambioFiltro: 18,

  // Equivalencia en la otra moneda que se MUESTRA en la ficha ("≈ US$385,000").
  // null = no se muestra. Poner el tipo de cambio de referencia y su fecha, y actualizarlo.
  tipoCambioReferencia: null as null | { valor: number; fecha: string },

  // Estilo de ficha automático (si la ficha no trae `estilo:`): Firma cuando el precio en pesos
  // llega a este umbral y hay al menos 12 fotos. null = nunca se elige Firma solo.
  umbralFirmaMXN: null as null | number,
};

// Ancho de cada versión de foto que genera scripts/nueva-propiedad.mjs
export const anchosFoto = [480, 960, 1600] as const;
