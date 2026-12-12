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
    interiorismo: '/img/interiorismo.webp' as null | string, // sección "Diseño de interiores" (se abre al bajar)
    sobre: '/img/quienes-somos.webp' as null | string, // retrato (vertical)
    // Foto de ambiente junto al retrato en "Detrás de Izra Lane". Ideal: una foto real de Israel en contexto
    // (recorriendo un desarrollo, en un interior que diseñó). Mientras, la portada 3 del listado.
    sobreAmbiente: 'https://listings.izralane.com/portada/portada-3-1600.webp' as null | string,
  },
  // Ciudades de "Detrás de Izra Lane", en este orden. Cada una lleva al listado filtrado por su zona.
  // foto: 'carpeta-de-la-propiedad/número de foto' para la imagen que aparece al pasar el mouse.
  // Si esa propiedad deja de estar publicada (o es null), se usa la primera propiedad publicada de la zona.
  // Una ciudad sin propiedades publicadas invita a escribir por WhatsApp.
  ciudades: [
    { nombre: 'Playa del Carmen', foto: 'il-0005-playa-del-carmen-corasol-punta-laguna/01' },
    { nombre: 'Tulum', foto: 'il-0009-tulum-sanam-private-community/07' },
    { nombre: 'Cancún', foto: null },
    { nombre: 'Mérida', foto: 'il-0015-merida-zen-ha/01' },
  ] as { nombre: string; foto: string | null }[],
  video: {
    hero: '/video/hero.mp4' as null | string, // loop de 15 s (playa, alberca, terraza, spa, alberca infinita, torre, mar), tomas al 75 %, color nivelado, sin audio, H.264 yuv420p (3.8 MB)
    // Versión para celular en vertical: la franja central que de todos modos se ve en el teléfono (406×720, 0.8 MB).
    heroMovil: '/video/hero-movil.mp4' as null | string,
  },
};

// Cookie compartida por *.izralane.com: el listado sabe qué perfil eligió el visitante aquí.
export const dominioCookie = '.izralane.com';

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
