// Ajustes de la landing. Cambiar aquí, no en las páginas.
// La landing solo tiene tres salidas: WhatsApp, el listado y el sitio de interiorismo.

export const sitio = {
  // Dominio donde vive HOY. Al pasar a producción: 'https://izralane.com'
  dominio: 'https://nuevapagina.izralane.com',
  listings: 'https://listings.izralane.com',
  interiorismo: 'https://interidesign.com',
  marca: 'Izra Lane',

  whatsapp: '525554610277',
  telefonoVisible: '55 5461 0277',
  correo: 'israel.asesorinmobiliario@gmail.com', // solo para datos estructurados (Google), no se muestra

  // true = fuera de Google (noindex + robots.txt cerrado). Cambiar a false al pasar a izralane.com.
  modoPrevio: true,

  // Material en public/img/ y public/video/. null = espacio "foto pendiente".
  fotos: {
    hero: null as null | string, // imagen fija mientras carga el video, p. ej. '/img/hero.webp'
    propiedades: null as null | string, // puerta "Propiedades"
    interiorismo: null as null | string, // puerta "Interior Design"
    sobre: null as null | string, // retrato del fundador (profesional, vertical)
  },
  video: {
    hero: null as null | string, // MP4 comprimido (≈1–2 MB, 1280 px, sin audio), p. ej. '/video/hero.mp4'
  },
};

// Cookie compartida por *.izralane.com: el listado sabe qué perfil eligió el visitante aquí.
export const dominioCookie = '.izralane.com';

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
