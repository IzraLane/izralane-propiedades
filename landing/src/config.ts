// Ajustes de la landing. Cambiar aquí, no en las páginas.
// La landing solo tiene tres salidas: WhatsApp, el listado y el sitio de interiorismo.

export const sitio = {
  // Dominio donde vive HOY. Al pasar a producción: 'https://izralane.com'
  dominio: 'https://nuevapagina.izralane.com',
  listings: 'https://listings.izralane.com',
  interiorismo: 'https://interidesign.com',
  instagram: 'https://www.instagram.com/izralane/',
  marca: 'Izra Lane',

  whatsapp: '529996384689', // línea oficial de Izra Lane: atención personal y asistente automatizado
  telefonoVisible: '999 638 4689',
  correo: 'israel.asesorinmobiliario@gmail.com', // solo para datos estructurados (Google), no se muestra

  // true = fuera de Google (noindex + robots.txt cerrado). Cambiar a false al pasar a izralane.com.
  modoPrevio: true,

  // Material en public/img/ y public/video/. null = espacio "foto pendiente".
  fotos: {
    hero: '/img/hero.webp' as null | string, // imagen fija mientras carga el video
    propiedades: 'https://listings.izralane.com/portada/portada-1-1600.webp' as null | string, // puerta "Propiedades" (portada del listado)
    interiorismo: '/img/interiorismo.webp' as null | string, // puerta "Interior Design" (imagen de ambiente, generada con IA)
    sobre: '/img/quienes-somos.webp' as null | string, // retrato (vertical)
  },
  video: {
    hero: '/video/hero.mp4' as null | string, // loop de 16 s, tomas tranquilas al 75 %, color nivelado, sin audio (3.5 MB)
  },
};

// Cookie compartida por *.izralane.com: el listado sabe qué perfil eligió el visitante aquí.
export const dominioCookie = '.izralane.com';

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
