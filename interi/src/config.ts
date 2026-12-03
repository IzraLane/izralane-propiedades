// Ajustes de INTERI. Cambiar aquí, no en las páginas.

export const sitio = {
  dominio: 'https://interidesign.com',
  marca: 'INTERI',
  izralane: 'https://izralane.com',

  whatsapp: '525554610277',
  telefonoVisible: '55 5461 0277',
  correo: 'israel.asesorinmobiliario@gmail.com', // cambiar por hola@interidesign.com cuando exista

  // true = fuera de Google (noindex). Cambiar a false cuando haya fotos de proyectos reales.
  modoPrevio: true,

  // Fotos en public/img/. null = espacio "foto pendiente".
  fotos: {
    portada: null as null | string,
    estudio: null as null | string,
  },
  // Proyectos reales para la galería: { foto: '/img/proyectos/x.webp', lugar: 'Playa del Carmen', tipo: 'Departamento' }
  proyectos: [] as { foto: string; lugar: string; tipo: string }[],
};

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const enlaceCorreo = (asunto: string, cuerpo: string) =>
  `mailto:${sitio.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
