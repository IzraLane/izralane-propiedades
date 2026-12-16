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
  // Obras seleccionadas de la portada. Fotos reales retocadas solo en luz, color y nivel (nada inventado).
  // Cada obra: 2 fotos grandes + carrusel corto; el proyecto completo se pide por WhatsApp.
  // enObra: true = proyecto en construcción; se muestra con su etiqueta y sus imágenes son renders.
  // Orden de ciudades: siempre Playa del Carmen, Tulum, Cancún.
  obras: [
    {
      nombre: 'Corasol', ciudad: 'Playa del Carmen',
      fotos: [
        { foto: 'obra-corasol-01-sala', forma: 4 / 5, alt: { es: 'Sala con muro de concreto, sofá modular y mesa de travertino', en: 'Living room with concrete wall, modular sofa and travertine table' } },
        { foto: 'obra-corasol-03-recamara', forma: 4 / 5, alt: { es: 'Recámara con cabecera de madera y lámpara de fibra', en: 'Bedroom with wood headboard and woven pendant' } },
        { foto: 'obra-corasol-02-sala-detalle', forma: 4 / 5, alt: { es: 'Detalle de la sala y mesa de centro acanalada', en: 'Living room detail and fluted coffee table' } },
      ],
    },
    {
      nombre: 'Ceiba at 25', ciudad: 'Playa del Carmen', enObra: true,
      fotos: [
        { foto: 'obra-ceiba-01-sala', forma: 3 / 2, alt: { es: 'Render de la sala', en: 'Living room render' } },
        { foto: 'obra-ceiba-02-recamara', forma: 4 / 5, alt: { es: 'Render de la recámara', en: 'Bedroom render' } },
        { foto: 'obra-ceiba-03-sala-terraza', forma: 3 / 2, alt: { es: 'Render de la sala con terraza', en: 'Living room and terrace render' } },
        { foto: 'obra-ceiba-04-comedor', forma: 3 / 2, alt: { es: 'Render del comedor', en: 'Dining room render' } },
      ],
    },
    {
      nombre: 'Nequen', ciudad: 'Tulum',
      fotos: [
        { foto: 'obra-nequen-01-sala-cocina', forma: 4 / 5, alt: { es: 'Sala, comedor de parota y cocina con lámparas de palma', en: 'Living, parota dining table and kitchen with palm pendants' } },
        { foto: 'obra-nequen-03-recamara', forma: 4 / 5, alt: { es: 'Recámara con macramé y lámparas de henequén', en: 'Bedroom with macramé and henequen pendants' } },
        { foto: 'obra-nequen-02-comedor', forma: 4 / 5, alt: { es: 'Comedor y sala con espejo de fibra', en: 'Dining and living area with woven mirror' } },
      ],
    },
    {
      nombre: 'Humana', ciudad: 'Tulum',
      fotos: [
        { foto: 'obra-humana-01-amenidades', forma: 3 / 2, alt: { es: 'Vista de las amenidades y la alberca al atardecer', en: 'Amenities and pool at dusk' } },
        { foto: 'obra-humana-03-recamara-madera', forma: 3 / 2, alt: { es: 'Recámara con muro de madera y lámparas de ratán', en: 'Bedroom with wood wall and rattan pendants' } },
        { foto: 'obra-humana-02-sala', forma: 3 / 2, alt: { es: 'Sala con sofá verde olivo y mesas de madera', en: 'Living room with olive sofa and wood tables' } },
        { foto: 'obra-humana-04-recamara-principal', forma: 3 / 2, alt: { es: 'Recámara principal con lámparas tejidas', en: 'Main bedroom with woven pendants' } },
      ],
    },
    {
      nombre: 'Aflora', ciudad: 'Tulum',
      fotos: [
        { foto: 'obra-aflora-01-sala-cocina', forma: 4 / 5, alt: { es: 'Sala y cocina con gabinetes de madera y sillones de cuerda', en: 'Living room and kitchen with wood cabinetry and rope armchairs' } },
        { foto: 'obra-aflora-02-bano', forma: 4 / 5, alt: { es: 'Baño con espejo de arco iluminado', en: 'Bathroom with backlit arched mirror' } },
      ],
    },
  ] as { nombre: string; ciudad: string; enObra?: boolean; fotos: { foto: string; forma: number; alt: Texto }[] }[],
  // Testimonios reales, con permiso del cliente. Se muestran solo si hay al menos uno.
  testimonios: [] as { texto: Texto; nombre: string; proyecto: Texto }[],
};

export const enlaceWhatsApp = (mensaje: string) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const enlaceCorreo = (asunto: string, cuerpo: string) =>
  `mailto:${sitio.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
