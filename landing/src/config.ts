// Ajustes de la landing. Cambiar aquí, no en las páginas.
// La landing solo tiene tres salidas: WhatsApp, el listado y el sitio de interiorismo.

export const sitio = {
  // Dominio donde vive HOY. Al pasar a producción: 'https://izralane.com'
  dominio: 'https://nuevapagina.izralane.com',
  listings: 'https://listings.izralane.com',
  interiorismo: 'https://interidesign.com',
  instagram: 'https://www.instagram.com/izralane/',
  marca: 'Izra Lane',

  whatsapp: '525554610277',
  telefonoVisible: '55 5461 0277',
  correo: 'israel.asesorinmobiliario@gmail.com', // solo para datos estructurados (Google), no se muestra

  // true = fuera de Google (noindex + robots.txt cerrado). Cambiar a false al pasar a izralane.com.
  modoPrevio: true,

  // Material en public/img/ y public/video/. null = espacio "foto pendiente".
  fotos: {
    hero: '/img/hero.webp' as null | string, // imagen fija mientras carga el video
    propiedades: 'https://listings.izralane.com/portada/portada-1-1600.webp' as null | string, // puerta "Propiedades" (portada del listado)
    interiorismo: '/img/interiorismo.webp' as null | string, // puerta "Interior Design"
    sobre: '/img/quienes-somos.webp' as null | string, // retrato (vertical)
  },
  video: {
    hero: '/video/hero.mp4' as null | string, // loop de 15 s (playa, alberca, terraza, spa, alberca infinita, torre, mar), tomas al 75 %, color nivelado, sin audio, H.264 yuv420p (3.8 MB)
  },
};

// Cookie compartida por *.izralane.com: el listado sabe qué perfil eligió el visitante aquí.
export const dominioCookie = '.izralane.com';

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
