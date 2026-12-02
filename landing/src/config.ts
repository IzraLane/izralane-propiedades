// Ajustes de la landing. Cambiar aquí, no en las páginas.

export const sitio = {
  // Dominio donde vive HOY. Al pasar a producción: 'https://izralane.com'
  dominio: 'https://nuevapagina.izralane.com',
  listings: 'https://listings.izralane.com',
  marca: 'Izra Lane',

  whatsapp: '525554610277',
  telefonoVisible: '55 5461 0277',
  correo: 'israel.asesorinmobiliario@gmail.com',

  // true = fuera de Google (noindex + robots.txt cerrado). Cambiar a false al pasar a izralane.com.
  modoPrevio: true,

  // Fotos de la landing en public/img/. null = se muestra un espacio "foto pendiente".
  fotos: {
    hero: null as null | string, // p. ej. '/img/hero.webp'
    interiorismo: null as null | string,
  },
};

// Zonas que enlazan al listado filtrado (?zona=<slug>). El slug debe coincidir con el del listado.
export const zonas = [
  { slug: 'tulum', nombre: 'Tulum' },
  { slug: 'playa-del-carmen', nombre: 'Playa del Carmen' },
  { slug: 'puerto-aventuras', nombre: 'Puerto Aventuras' },
  { slug: 'cancun', nombre: 'Cancún' },
  { slug: 'merida', nombre: 'Mérida' },
] as const;

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
