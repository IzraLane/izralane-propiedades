// Textos de INTERI. Español primero; el inglés se adapta, no se traduce literal.

export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const otroIdioma = (l: Idioma): Idioma => (l === 'es' ? 'en' : 'es');

const es = {
  meta: {
    titulo: 'INTERI · Diseño de interiores y muebles a medida en Playa del Carmen y Tulum',
    descripcion:
      'Estudio de diseño de interiores y muebles a medida en Tulum, Playa del Carmen y Cancún: mobiliario de diseño, amueblado de departamentos, rentas vacacionales y desarrollos.',
  },
  nav: { proyectos: 'Proyectos', estudio: 'Estudio', servicios: 'Servicios', proceso: 'Proceso', zonas: 'Zonas', ediciones: 'Ediciones', contacto: 'Contacto', idioma: 'EN', idiomaLargo: 'English', saltar: 'Saltar al contenido', inicio: 'INTERI, inicio', menu: 'Menú', cerrar: 'Cerrar', cotizar: 'Cotizar', cotizarLargo: 'Cotizar por WhatsApp', escribenos: 'Escríbenos' },
  pendiente: 'Imagen pendiente',
  hero: {
    bajada: 'Diseño de interiores, muebles a medida y amueblado de departamentos en Tulum, Playa del Carmen y Cancún.',
    linea: 'Design & Architecture',
    lugar: 'Riviera Maya · México',
    h1: 'Interiorismo y muebles a medida',
    h1b: 'en la Riviera Maya.',
    desliza: 'Desliza',
  },
  tres: {
    etiqueta: 'El estudio',
    items: [
      { t: 'Diseñamos.', d: 'Concepto, distribución y paleta de materiales para casas, departamentos y desarrollos.' },
      { t: 'Fabricamos.', d: 'Muebles a medida en maderas tropicales, piedra y fibras, hechos en talleres de la Riviera Maya.' },
      { t: 'Instalamos.', d: 'Entregamos hasta la última pieza, con un solo equipo responsable de principio a fin.' },
    ],
  },
  proceso: { etiqueta: 'Proceso', titulo: 'Del primer boceto', cursiva: 'a la última pieza.', texto: 'Cuatro pasos y un solo equipo responsable en cada uno.' },
  materiales: {
    etiqueta: 'Materiales',
    titulo: 'Materiales que',
    cursiva: 'envejecen bien.',
    texto: 'La humedad y el salitre acaban rápido con los muebles de tienda. Elegimos maderas, piedra y fibras que aguantan el Caribe y se ven mejor con los años.',
    lista: ['Tzalam', 'Parota', 'Travertino', 'Chukum', 'Lino', 'Henequén', 'Barro', 'Latón'],
  },
  ciudades: {
    etiqueta: 'Zonas',
    titulo: 'Dónde',
    cursiva: 'diseñamos.',
    desc: {
      'interiores-tulum': 'Villas, departamentos y rentas vacacionales',
      'interiores-playa': 'Nuestra base: casas, departamentos y desarrollos',
      'interiores-cancun': 'Departamentos, casas y desarrollos',
    } as Record<string, string>,
  },
  frase: { antes: 'Interiores que respiran el Caribe:', cursiva: 'luz filtrada,', despues: 'materiales que envejecen bien y piezas elegidas una por una.' },
  terraza: 'Terraza',
  proyectos: { titulo: 'Proyectos', zonas: 'Tulum · Playa del Carmen' },
  estudio: {
    etiqueta: 'Lo que hacemos',
    titulo: 'Diseño que',
    cursiva: 'permanece.',
    texto: 'Somos un estudio de diseño de interiores y mobiliario. Diseñamos, fabricamos e instalamos: desde una pieza a medida hasta el amueblado completo de un desarrollo, con un solo equipo responsable de principio a fin.',
    servicios: [
      { pagina: 'interiores-playa', titulo: 'Diseño de interiores', texto: 'Concepto, distribución, paleta de materiales y selección de cada pieza para casas, departamentos y villas.' },
      { pagina: 'muebles', titulo: 'Muebles a medida', texto: 'Muebles mandados a hacer para tu espacio: cocinas, closets, camas, mesas y libreros en maderas tropicales y piedra.' },
      { pagina: 'mobiliario', titulo: 'Mobiliario de diseño', texto: 'Muebles, iluminación, textiles y accesorios seleccionados o importados, listos para entregar e instalar.' },
      { pagina: 'paquetes', titulo: 'Amueblado llave en mano', texto: 'Departamentos y casas para vivir o para renta vacacional, entregados completos y listos para fotografiar.' },
      { pagina: 'desarrollos', titulo: 'Desarrollos y hospitalidad', texto: 'Departamentos muestra, áreas comunes y amueblado por lote para desarrolladores, hoteles y rentas.' },
      { pagina: 'renovacion', titulo: 'Remodelación', texto: 'Dirección de obra con especialistas, de la demolición a la entrega.' },
    ],
    paso: 'Paso',
    pasos: [
      { titulo: 'Visita y medición', texto: 'Conocemos el espacio y medimos en sitio.' },
      { titulo: 'Concepto y paleta', texto: 'Moodboard, distribución y muestras reales de material.' },
      { titulo: 'Fabricación', texto: 'Cada pieza se fabrica o se importa y pasa control de calidad antes de salir.' },
      { titulo: 'Instalación y entrega', texto: 'Instalamos, ajustamos y entregamos hasta la última pieza.' },
    ],
    red: {
      titulo: 'Amueblado completo, aunque estés lejos.',
      texto: 'Amueblamos departamentos, casas y desarrollos en Tulum, Playa del Carmen y Cancún, también para propietarios que viven fuera de México.',
      firma: 'Dirección de diseño de Izra Lane, con talleres de la Riviera Maya.',
      puntos: [
        { t: 'Propuesta por videollamada', d: 'Te presentamos concepto, piezas y presupuesto sin que tengas que viajar.' },
        { t: 'Fotos de avance cada semana', d: 'Ves la fabricación y la instalación mientras suceden.' },
        { t: 'Entrega lista para vivir o rentar', d: 'Llegas y está todo: muebles, blancos, cocina y decoración.' },
      ],
      oficios: ['Diseño', 'Carpintería fina', 'Tapicería', 'Piedra y travertino', 'Herrería', 'Iluminación', 'Textiles', 'Instalación'],
    },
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
  pagina: {
    cotizar: 'Cotizar por WhatsApp',
    inicio: 'Inicio',
    como: 'Cómo',
    comoCursiva: 'trabajamos.',
    pasos: [
      { titulo: 'Llamada de 20 minutos', texto: 'Por videollamada si estás lejos: unidad, presupuesto, uso y fecha.' },
      { titulo: 'Propuesta en 48 horas', texto: 'Paquete o proyecto, moodboard y precio.' },
      { titulo: 'Anticipo y medición', texto: 'Con el anticipo medimos en sitio.' },
      { titulo: 'Fabricación', texto: 'Fotos de avance cada semana y fechas por escrito.' },
      { titulo: 'Instalación y entrega', texto: 'Instalamos, revisamos con checklist y entregamos.' },
    ],
    preguntas: 'Preguntas',
    preguntasCursiva: 'frecuentes.',
    relacionadas: 'También te puede interesar',
    cta: 'Cuéntanos de tu',
    ctaCursiva: 'proyecto.',
  },
  pie: { estudio: 'INTERI Design & Architecture · Tulum · Playa del Carmen · Cancún', hermano: 'Estudio hermano de Izra Lane', servicios: 'Servicios', ciudades: 'Ciudades' },
  error: { titulo: 'Esta página no existe.', volver: 'Volver al inicio' },
};

type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'INTERI · Interior Design & Custom Furniture in Playa del Carmen and Tulum',
    descripcion:
      'Interior design and custom furniture studio in Tulum, Playa del Carmen and Cancún: designer furniture, condo and vacation rental furnishing, and developments.',
  },
  nav: { proyectos: 'Projects', estudio: 'Studio', servicios: 'Services', proceso: 'Process', zonas: 'Locations', ediciones: 'Editions', contacto: 'Contact', idioma: 'ES', idiomaLargo: 'Español', saltar: 'Skip to content', inicio: 'INTERI, home', menu: 'Menu', cerrar: 'Close', cotizar: 'Get a quote', cotizarLargo: 'Get a quote on WhatsApp', escribenos: 'Write to us' },
  pendiente: 'Image pending',
  hero: {
    bajada: 'Interior design, custom furniture and condo furniture packages in Tulum, Playa del Carmen and Cancun.',
    linea: 'Design & Architecture',
    lugar: 'Riviera Maya · Mexico',
    h1: 'Interior design and custom furniture',
    h1b: 'in the Riviera Maya.',
    desliza: 'Scroll',
  },
  tres: {
    etiqueta: 'The studio',
    items: [
      { t: 'We design.', d: 'Concept, layout and material palette for homes, condos and developments.' },
      { t: 'We build.', d: 'Custom furniture in tropical hardwoods, stone and natural fibres, made by Riviera Maya workshops.' },
      { t: 'We install.', d: 'We hand over down to the last piece, with one team accountable from start to finish.' },
    ],
  },
  proceso: { etiqueta: 'Process', titulo: 'From the first sketch', cursiva: 'to the final piece.', texto: 'Four steps, and one team accountable for each of them.' },
  materiales: {
    etiqueta: 'Materials',
    titulo: 'Materials that',
    cursiva: 'age gracefully.',
    texto: 'Humidity and salt air are hard on store-bought furniture. We choose woods, stone and fibres that stand up to the Caribbean and look better with time.',
    lista: ['Tzalam', 'Parota', 'Travertine', 'Chukum', 'Linen', 'Henequen', 'Clay', 'Brass'],
  },
  ciudades: {
    etiqueta: 'Locations',
    titulo: 'Where we',
    cursiva: 'design.',
    desc: {
      'interiores-tulum': 'Villas, condos and vacation rentals',
      'interiores-playa': 'Our home base: homes, condos and developments',
      'interiores-cancun': 'Condos, homes and developments',
    } as Record<string, string>,
  },
  frase: { antes: 'Interiors that breathe the Caribbean:', cursiva: 'filtered light,', despues: 'materials that age gracefully and pieces chosen one by one.' },
  terraza: 'Terrace',
  proyectos: { titulo: 'Projects', zonas: 'Tulum · Playa del Carmen' },
  estudio: {
    etiqueta: 'What we do',
    titulo: 'Design that',
    cursiva: 'endures.',
    texto: 'We are an interior and furniture design studio. We design, build and install: from a single custom piece to furnishing an entire development, with one team accountable from start to finish.',
    servicios: [
      { pagina: 'interiores-playa', titulo: 'Interior design', texto: 'Concept, layout, material palette and every piece selected for homes, condos and villas.' },
      { pagina: 'muebles', titulo: 'Custom furniture', texto: 'Made-to-measure kitchens, closets, beds, tables and shelving in tropical hardwoods and stone.' },
      { pagina: 'mobiliario', titulo: 'Designer furniture', texto: 'Curated and imported furniture, lighting, textiles and objects, delivered and installed.' },
      { pagina: 'paquetes', titulo: 'Turnkey furnishing', texto: 'Homes and condos, to live in or to rent, handed over complete and ready to photograph.' },
      { pagina: 'desarrollos', titulo: 'Developments & hospitality', texto: 'Model units, amenities and furniture packages for developers, hotels and rentals.' },
      { pagina: 'renovacion', titulo: 'Renovation', texto: 'We run the build with trusted specialists, from demolition to handover.' },
    ],
    paso: 'Step',
    pasos: [
      { titulo: 'Visit & measure', texto: 'We get to know the space and measure on site.' },
      { titulo: 'Concept & palette', texto: 'Moodboard, layout and real material samples.' },
      { titulo: 'Production', texto: 'Every piece is built or sourced and checked before it leaves.' },
      { titulo: 'Install & handover', texto: 'We install, fine-tune and hand over down to the last piece.' },
    ],
    red: {
      titulo: 'Fully furnished, even from abroad.',
      texto: 'We furnish condos, homes and developments in Tulum, Playa del Carmen and Cancun, including for owners who live abroad.',
      firma: 'Design direction by Izra Lane, built by Riviera Maya workshops.',
      puntos: [
        { t: 'Proposal over video call', d: 'Concept, pieces and budget presented without you having to fly in.' },
        { t: 'Weekly progress photos', d: 'See production and installation as they happen.' },
        { t: 'Ready to live in or rent', d: 'Arrive to everything in place: furniture, linens, kitchen and decor.' },
      ],
      oficios: ['Design', 'Fine carpentry', 'Upholstery', 'Stone & travertine', 'Metalwork', 'Lighting', 'Textiles', 'Installation'],
    },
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
  pagina: {
    cotizar: 'Get a quote on WhatsApp',
    inicio: 'Home',
    como: 'How we',
    comoCursiva: 'work.',
    pasos: [
      { titulo: '20-minute call', texto: 'On video if you’re abroad: unit, budget, use and timing.' },
      { titulo: 'Proposal in 48 hours', texto: 'Package or project, moodboard and price.' },
      { titulo: 'Deposit & site measure', texto: 'Once the deposit is in, we measure on site.' },
      { titulo: 'Production', texto: 'Weekly progress photos and dates in writing.' },
      { titulo: 'Install & handover', texto: 'We install, check every item and hand over.' },
    ],
    preguntas: 'Frequently asked',
    preguntasCursiva: 'questions.',
    relacionadas: 'You might also like',
    cta: 'Tell us about your',
    ctaCursiva: 'project.',
  },
  pie: { estudio: 'INTERI Design & Architecture · Tulum · Playa del Carmen · Cancún', hermano: 'A sister studio of Izra Lane', servicios: 'Services', ciudades: 'Locations' },
  error: { titulo: 'This page doesn’t exist.', volver: 'Back home' },
};

export const textos: Record<Idioma, Textos> = { es, en };
