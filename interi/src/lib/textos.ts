// Textos de INTERI. Español primero; el inglés se adapta, no se traduce literal.

export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const otroIdioma = (l: Idioma): Idioma => (l === 'es' ? 'en' : 'es');

const es = {
  meta: {
    titulo: 'INTERI · Diseño de interiores y arquitectura en Playa del Carmen',
    descripcion:
      'Estudio de diseño de interiores en Playa del Carmen, Tulum y Cancún: residencias, departamentos, cocinas y carpintería a medida, remodelación y amueblado para renta vacacional.',
  },
  nav: { servicios: 'Servicios', proyectos: 'Proyectos', catalogo: 'Catálogo', contacto: 'Contacto', idioma: 'English', saltar: 'Saltar al contenido' },
  hero: {
    titulo: 'Diseño de interiores en el Caribe mexicano.',
    bajada: 'Residencias, departamentos y espacios para renta vacacional en Playa del Carmen, Tulum y Cancún.',
    cta: 'Pedir catálogo',
    cta2: 'Cotizar un proyecto',
    fotoPendiente: 'Foto de proyecto pendiente',
  },
  intro: 'Diseñamos para el clima y la forma de vivir del Caribe: materiales que resisten la humedad y el salitre, luz natural bien aprovechada y espacios que se sienten tan bien como se ven.',
  servicios: {
    titulo: 'Servicios',
    lista: [
      { titulo: 'Diseño de interiores', texto: 'Concepto, distribución, paleta de materiales y selección de cada pieza.' },
      { titulo: 'Cocinas y carpintería a medida', texto: 'Gabinetes, closets, paneles y muebles fabricados para tu espacio.' },
      { titulo: 'Remodelación', texto: 'Coordinamos a los especialistas y dirigimos la obra de principio a fin.' },
      { titulo: 'Amueblado para renta vacacional', texto: 'Equipamiento completo, listo para fotografiar y rentar.' },
    ],
  },
  proyectos: { titulo: 'Proyectos', pendiente: 'Foto de proyecto' },
  catalogo: {
    antetitulo: 'Catálogo',
    titulo: 'Piezas de diseño para tu espacio.',
    texto: 'Muebles, lámparas, arte y objetos seleccionados. Pide el catálogo y te lo enviamos.',
    whatsapp: 'Pedir por WhatsApp',
    correo: 'Pedir por correo',
    mensaje: 'Hola, me gustaría recibir el catálogo de piezas de INTERI.',
    asunto: 'Catálogo INTERI',
    cuerpo: 'Hola, me gustaría recibir el catálogo de piezas de INTERI.\n\nNombre:\nCiudad:\nEspacio que quiero amueblar:',
  },
  proceso: {
    titulo: 'Cómo trabajamos',
    pasos: [
      { titulo: 'Visita y diagnóstico', texto: 'Conocemos el espacio, cómo lo vives y qué necesitas de él.' },
      { titulo: 'Propuesta y cotización', texto: 'Concepto, materiales y presupuesto claro antes de empezar.' },
      { titulo: 'Medición y fabricación', texto: 'Con el anticipo medimos al milímetro y arrancamos fabricación.' },
      { titulo: 'Instalación y entrega', texto: 'Instalamos, ajustamos cada detalle y te entregamos listo.' },
    ],
  },
  contacto: {
    titulo: 'Hablemos de tu espacio.',
    texto: 'Cuéntanos qué tienes en mente y te respondemos con una propuesta.',
    whatsapp: 'Escribir por WhatsApp',
    correo: 'Enviar correo',
    mensaje: 'Hola, me interesa cotizar un proyecto de interiorismo con INTERI.',
    asunto: 'Proyecto de interiorismo',
  },
  pie: { hermano: 'Un estudio hermano de', lema: 'Diseño de interiores y arquitectura en el Caribe mexicano.', derechos: 'Todos los derechos reservados.' },
};

type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'INTERI · Interior Design & Architecture in Playa del Carmen',
    descripcion:
      'Interior design studio in Playa del Carmen, Tulum and Cancún: residences, condos, custom kitchens and millwork, renovations and vacation rental furnishing.',
  },
  nav: { servicios: 'Services', proyectos: 'Projects', catalogo: 'Catalog', contacto: 'Contact', idioma: 'Español', saltar: 'Skip to content' },
  hero: {
    titulo: 'Interior design in the Mexican Caribbean.',
    bajada: 'Residences, condos and vacation rentals in Playa del Carmen, Tulum and Cancún.',
    cta: 'Request the catalog',
    cta2: 'Start a project',
    fotoPendiente: 'Project photo pending',
  },
  intro: 'We design for Caribbean weather and Caribbean living: materials that stand up to humidity and salt air, natural light used well, and spaces that feel as good as they look.',
  servicios: {
    titulo: 'Services',
    lista: [
      { titulo: 'Interior design', texto: 'Concept, layout, material palette and every piece selected.' },
      { titulo: 'Custom kitchens & millwork', texto: 'Cabinets, closets, paneling and furniture built for your space.' },
      { titulo: 'Renovation', texto: 'We bring in the right specialists and run the project start to finish.' },
      { titulo: 'Vacation rental furnishing', texto: 'Fully equipped, ready to photograph and rent.' },
    ],
  },
  proyectos: { titulo: 'Projects', pendiente: 'Project photo' },
  catalogo: {
    antetitulo: 'Catalog',
    titulo: 'Design pieces for your space.',
    texto: 'Curated furniture, lighting, art and objects. Request the catalog and we’ll send it over.',
    whatsapp: 'Request on WhatsApp',
    correo: 'Request by email',
    mensaje: 'Hi, I’d like to receive the INTERI catalog.',
    asunto: 'INTERI catalog',
    cuerpo: 'Hi, I’d like to receive the INTERI catalog.\n\nName:\nCity:\nSpace I want to furnish:',
  },
  proceso: {
    titulo: 'How we work',
    pasos: [
      { titulo: 'Visit & assessment', texto: 'We get to know the space, how you live in it and what you need.' },
      { titulo: 'Proposal & quote', texto: 'Concept, materials and a clear budget before we start.' },
      { titulo: 'Measuring & production', texto: 'Once the deposit is in, we measure precisely and start production.' },
      { titulo: 'Installation & handover', texto: 'We install, fine-tune every detail and hand it over ready.' },
    ],
  },
  contacto: {
    titulo: 'Let’s talk about your space.',
    texto: 'Tell us what you have in mind and we’ll come back with a proposal.',
    whatsapp: 'Message us on WhatsApp',
    correo: 'Send an email',
    mensaje: 'Hi, I’d like a quote for an interior design project with INTERI.',
    asunto: 'Interior design project',
  },
  pie: { hermano: 'A sister studio of', lema: 'Interior design and architecture in the Mexican Caribbean.', derechos: 'All rights reserved.' },
};

export const textos: Record<Idioma, Textos> = { es, en };
