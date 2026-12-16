// Ajustes de INTERI. Cambiar aquí, no en las páginas.
// Fotos: poner el original en interi/fotos/<nombre>.jpg y correr `npm run fotos`.
// Aquí se escribe solo <nombre> (sin extensión). null = espacio "imagen pendiente".

type Texto = { es: string; en: string };

export type Proyecto = {
  slug: string; // ej. 'residencia-tulum-01'
  nombre: Texto;
  ciudad: string;
  anio: number;
  tipo: Texto;
  m2?: number;
  alcance: Texto;
  fotografia?: string;
  historia: { es: string[]; en: string[] };
  materiales: { nombre: Texto; color: string }[];
  portada: string; // foto
  galeria: string[]; // fotos
  antes?: string; // foto del estado original (mismo ángulo que `despues`)
  despues?: string;
};

export const sitio = {
  dominio: 'https://interidesign.com',
  marca: 'INTERI',
  izralane: 'https://izralane.com',

  whatsapp: '525554610277',
  telefonoVisible: '55 5461 0277',
  correo: 'israel.asesorinmobiliario@gmail.com', // cambiar por hola@interidesign.com cuando exista

  // true = fuera de Google (noindex). Cambiar a false para lanzar.
  modoPrevio: true,

  // Imágenes de ambiente (pueden ser generadas). Nunca se presentan como proyectos.
  fotos: {
    portada: 'portada' as string | null, // horizontal
    portadaMovil: 'portada-movil' as string | null, // vertical 4:5
    terraza: 'sala' as string | null, // horizontal, la imagen que crece
    terrazaMovil: 'terraza' as string | null, // vertical, la misma escena en celular
    estudio: 'estudio' as string | null, // 4:5, mesa de materiales
    paleta: 'paleta' as string | null, // 3:4, muestras vistas desde arriba
    israel: null as string | null, // foto real; si es null no se muestra "Hola, soy Israel"
  },

  // Piezas del catálogo: se piden por WhatsApp.
  ediciones: [
    { foto: null, grupo: { es: 'Asientos', en: 'Seating' }, nombre: { es: 'Banco de tzalam', en: 'Tzalam bench' }, detalle: { es: 'Madera maciza, acabado aceite', en: 'Solid wood, oil finish' } },
    { foto: null, grupo: { es: 'Asientos', en: 'Seating' }, nombre: { es: 'Butaca de ratán', en: 'Rattan armchair' }, detalle: { es: 'Estructura de parota', en: 'Parota wood frame' } },
    { foto: null, grupo: { es: 'Mesas', en: 'Tables' }, nombre: { es: 'Mesa de centro en travertino', en: 'Travertine coffee table' }, detalle: { es: 'Piedra con canto vivo', en: 'Raw-edged stone' } },
    { foto: null, grupo: { es: 'Mesas', en: 'Tables' }, nombre: { es: 'Mesa lateral de barro', en: 'Clay side table' }, detalle: { es: 'Hecha a mano', en: 'Handmade' } },
    { foto: null, grupo: { es: 'Iluminación', en: 'Lighting' }, nombre: { es: 'Lámpara de henequén', en: 'Henequen pendant' }, detalle: { es: 'Pantalla tejida, luz cálida', en: 'Woven shade, warm light' } },
    { foto: null, grupo: { es: 'Accesorios', en: 'Objects' }, nombre: { es: 'Jarrón de barro negro', en: 'Black clay vase' }, detalle: { es: 'Pieza única', en: 'One of a kind' } },
  ] as { foto: string | null; grupo: Texto; nombre: Texto; detalle: Texto }[],

  // Proyectos reales, solo con fotos reales. Si está vacío, la sección no aparece.
  proyectos: [] as Proyecto[],
  // Obras seleccionadas de la portada: solo fotos reales. Sin ficha: el book completo se pide por WhatsApp.
  obras: [
    { foto: null, tipo: null, ciudad: null },
    { foto: null, tipo: null, ciudad: null },
    { foto: null, tipo: null, ciudad: null },
    { foto: null, tipo: null, ciudad: null },
  ] as { foto: string | null; tipo: Texto | null; ciudad: string | null }[],
  // Testimonios reales, con permiso del cliente. Se muestran solo si hay al menos uno.
  testimonios: [] as { texto: Texto; nombre: string; proyecto: Texto }[],
};

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const enlaceCorreo = (asunto: string, cuerpo: string) =>
  `mailto:${sitio.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
