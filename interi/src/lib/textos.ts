// Textos de INTERI. Español primero; el inglés se adapta, no se traduce literal.

export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const otroIdioma = (l: Idioma): Idioma => (l === 'es' ? 'en' : 'es');

const es = {
  meta: {
    titulo: 'INTERI · Diseño de interiores en Tulum, Playa del Carmen y Cancún',
    descripcion:
      'Estudio de diseño de interiores en el Caribe mexicano: residencias, departamentos, cocinas, remodelación y amueblado para renta vacacional en Tulum, Playa del Carmen y Cancún.',
  },
  nav: { proyectos: 'Proyectos', estudio: 'Estudio', ediciones: 'Ediciones', contacto: 'Contacto', idioma: 'EN', idiomaLargo: 'English', saltar: 'Saltar al contenido', inicio: 'INTERI, inicio' },
  pendiente: 'Imagen pendiente',
  hero: { bajada: 'Estudio de diseño de interiores en Tulum, Playa del Carmen y Cancún.' },
  frase: { antes: 'Interiores que respiran el Caribe:', cursiva: 'luz filtrada,', despues: 'materiales que envejecen bien y piezas elegidas una por una.' },
  terraza: 'Terraza',
  proyectos: { titulo: 'Proyectos', zonas: 'Tulum · Playa del Carmen' },
  estudio: {
    titulo: 'Diseño que',
    cursiva: 'permanece.',
    texto: 'INTERI diseña interiores para el clima del Caribe: materiales que aguantan la humedad y el salitre, luz natural bien aprovechada y piezas elegidas una por una.',
    servicios: [
      { titulo: 'Diseño de interiores', texto: 'Concepto, distribución, paleta de materiales y selección de cada pieza.' },
      { titulo: 'Diseño de cocinas', texto: 'Cocinas abiertas pensadas para la luz, la ventilación y el uso diario.' },
      { titulo: 'Remodelación', texto: 'Dirección de obra con especialistas, de la demolición a la entrega.' },
      { titulo: 'Amueblado para renta vacacional', texto: 'Equipamiento completo, listo para fotografiar y rentar.' },
    ],
    paso: 'Paso',
    pasos: [
      { titulo: 'Visita y medición', texto: 'Conocemos el espacio y medimos en sitio.' },
      { titulo: 'Concepto y paleta', texto: 'Moodboard, distribución y muestras reales de material.' },
      { titulo: 'Proyecto y piezas', texto: 'Planos, presupuesto y selección de mobiliario.' },
      { titulo: 'Obra y entrega', texto: 'Coordinamos la ejecución hasta la última pieza.' },
    ],
  },
  israel: { hola: 'Hola, soy', nombre: 'Israel.', texto: 'Dirijo INTERI desde Playa del Carmen y coordino cada proyecto con un equipo de especialistas, del primer boceto a la última pieza.' },
  ediciones: {
    titulo: 'Ediciones',
    texto: 'Piezas que usamos en nuestros proyectos, hechas a pedido. Pídelas por WhatsApp y te enviamos medidas, materiales y tiempos.',
    solicitar: 'Solicitar',
    mensaje: 'Hola, me interesa la pieza:',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
  },
  contacto: {
    titulo: 'Hablemos de tu',
    cursiva: 'espacio.',
    whatsapp: 'WhatsApp',
    correo: 'Correo',
    zonas: 'Zonas',
    zonasTexto: 'Tulum · Playa del Carmen · Cancún',
    mensaje: 'Hola, quiero cotizar un proyecto de interiorismo con INTERI.',
  },
  ficha: {
    ubicacion: 'Ubicación', anio: 'Año', tipo: 'Tipo', superficie: 'Superficie', alcance: 'Alcance', fotografia: 'Fotografía',
    paleta: 'Paleta', muestras: 'materiales del proyecto', antes: 'Antes y', despues: 'después', antesCorto: 'Antes', despuesCorto: 'Después',
    comparar: 'Comparar antes y después', galeria: 'Galería', siguiente: 'Siguiente proyecto', volver: 'Todos los proyectos',
    mensaje: 'Hola, vi el proyecto {p} en su sitio y quiero cotizar algo similar.', cotizar: 'Quiero algo así',
  },
  pie: { estudio: 'INTERI Design & Architecture · Tulum · Playa del Carmen · Cancún', hermano: 'Estudio hermano de Izra Lane' },
  error: { titulo: 'Esta página no existe.', volver: 'Volver al inicio' },
};

type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'INTERI · Interior Design in Tulum, Playa del Carmen & Cancún',
    descripcion:
      'Interior design studio in the Mexican Caribbean: residences, condos, kitchens, renovations and vacation rental furnishing in Tulum, Playa del Carmen and Cancún.',
  },
  nav: { proyectos: 'Projects', estudio: 'Studio', ediciones: 'Editions', contacto: 'Contact', idioma: 'ES', idiomaLargo: 'Español', saltar: 'Skip to content', inicio: 'INTERI, home' },
  pendiente: 'Image pending',
  hero: { bajada: 'Interior design studio in Tulum, Playa del Carmen and Cancún.' },
  frase: { antes: 'Interiors that breathe the Caribbean:', cursiva: 'filtered light,', despues: 'materials that age gracefully and pieces chosen one by one.' },
  terraza: 'Terrace',
  proyectos: { titulo: 'Projects', zonas: 'Tulum · Playa del Carmen' },
  estudio: {
    titulo: 'Design that',
    cursiva: 'endures.',
    texto: 'INTERI designs interiors for Caribbean weather: materials that stand up to humidity and salt air, natural light used well, and every piece chosen with intent.',
    servicios: [
      { titulo: 'Interior design', texto: 'Concept, layout, material palette and every piece selected.' },
      { titulo: 'Kitchen design', texto: 'Open kitchens planned around light, airflow and everyday use.' },
      { titulo: 'Renovation', texto: 'We run the build with trusted specialists, from demolition to handover.' },
      { titulo: 'Vacation rental furnishing', texto: 'Fully equipped, ready to photograph and rent.' },
    ],
    paso: 'Step',
    pasos: [
      { titulo: 'Visit & measure', texto: 'We get to know the space and measure on site.' },
      { titulo: 'Concept & palette', texto: 'Moodboard, layout and real material samples.' },
      { titulo: 'Plans & pieces', texto: 'Drawings, budget and furniture selection.' },
      { titulo: 'Build & handover', texto: 'We see it through to the very last piece.' },
    ],
  },
  israel: { hola: 'Hi, I’m', nombre: 'Israel.', texto: 'I run INTERI from Playa del Carmen and lead every project with a team of specialists, from the first sketch to the final piece.' },
  ediciones: {
    titulo: 'Editions',
    texto: 'Pieces we use in our projects, made to order. Ask on WhatsApp and we’ll send sizes, materials and lead times.',
    solicitar: 'Enquire',
    mensaje: 'Hi, I’m interested in this piece:',
    anterior: 'Previous',
    siguiente: 'Next',
  },
  contacto: {
    titulo: 'Let’s talk about your',
    cursiva: 'space.',
    whatsapp: 'WhatsApp',
    correo: 'Email',
    zonas: 'Areas',
    zonasTexto: 'Tulum · Playa del Carmen · Cancún',
    mensaje: 'Hi, I’d like a quote for an interior design project with INTERI.',
  },
  ficha: {
    ubicacion: 'Location', anio: 'Year', tipo: 'Type', superficie: 'Area', alcance: 'Scope', fotografia: 'Photography',
    paleta: 'Palette', muestras: 'project materials', antes: 'Before &', despues: 'after', antesCorto: 'Before', despuesCorto: 'After',
    comparar: 'Compare before and after', galeria: 'Gallery', siguiente: 'Next project', volver: 'All projects',
    mensaje: 'Hi, I saw the {p} project on your site and I’d like a quote for something similar.', cotizar: 'I want something like this',
  },
  pie: { estudio: 'INTERI Design & Architecture · Tulum · Playa del Carmen · Cancún', hermano: 'A sister studio of Izra Lane' },
  error: { titulo: 'This page doesn’t exist.', volver: 'Back home' },
};

export const textos: Record<Idioma, Textos> = { es, en };
