// Todos los textos de la landing. Español primero; el inglés se adapta, no se traduce literal.
// Los perfiles cambian el texto y el mensaje de WhatsApp (el mensaje llega etiquetado).

export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const otroIdioma = (l: Idioma): Idioma => (l === 'es' ? 'en' : 'es');

export interface Perfil {
  id: string;
  boton: string;
  titulo: string;
  texto: string;
  extra?: string;
  mensaje: string;
}

const es = {
  meta: {
    titulo: 'Izra Lane · Bienes raíces e interiorismo en el Caribe mexicano',
    descripcion:
      'Asesoría inmobiliaria e interiorismo en Tulum, Playa del Carmen, Cancún, Puerto Aventuras y Mérida. Te acompañamos desde la búsqueda hasta la entrega.',
  },
  nav: { propiedades: 'Propiedades', interiorismo: 'Interiorismo', proceso: 'Cómo trabajamos', contacto: 'Contacto', idioma: 'English', saltar: 'Saltar al contenido', principal: 'Principal' },
  hero: {
    antetitulo: 'Riviera Maya · Cancún · Mérida',
    titulo: 'Propiedades en el Caribe mexicano, elegidas con criterio de diseño.',
    texto: 'Asesoría inmobiliaria e interiorismo. Te acompañamos desde la búsqueda hasta entregarte la propiedad lista para vivir o rentar.',
    cta: 'Ver propiedades',
    cta2: 'Agendar videollamada',
    fotoPendiente: 'Foto pendiente',
  },
  puertas: {
    titulo: 'Dos formas de empezar',
    propiedades: { titulo: 'Propiedades', texto: 'Preventa y entrega inmediata en venta y renta. Fichas completas, con planos, pagos y recorrido en video cuando existe.', cta: 'Explorar el listado' },
    interiorismo: { titulo: 'Interiorismo', texto: 'Diseño, mobiliario y equipamiento para vivir tu propiedad o dejarla lista para rentar.', cta: 'Ver el servicio' },
  },
  perfiles: {
    titulo: '¿Qué te trae al Caribe?',
    intro: 'Elige la opción que más se parece a tu caso.',
    cta: 'Escribir por WhatsApp',
    lista: [
      {
        id: 'eeuu',
        boton: 'Vivo en Estados Unidos',
        titulo: 'Compra en México sin venir cada mes.',
        texto: 'Te presentamos opciones por videollamada, recorremos las propiedades en video por ti y coordinamos firma y entrega, para que tu viaje sea el del cierre.',
        extra: 'Revisamos contigo si puedes usar tu crédito Infonavit o un crédito hipotecario en México.',
        mensaje: 'Hola, vivo en Estados Unidos y me interesa una propiedad en el Caribe mexicano.',
      },
      {
        id: 'vivir',
        boton: 'Busco dónde vivir',
        titulo: 'Una casa para tu día a día, no para la foto.',
        texto: 'Elegimos zona y propiedad según cómo vas a vivir: trayectos, escuelas, mantenimiento y cómo responde la construcción al clima de la costa.',
        extra: 'Te orientamos con crédito hipotecario o Infonavit.',
        mensaje: 'Hola, busco una propiedad para vivir en el Caribe mexicano.',
      },
      {
        id: 'invertir',
        boton: 'Quiero invertir',
        titulo: 'Los números completos antes de decidir.',
        texto: 'Preventa o entrega inmediata, con precio, plan de pagos, mantenimiento, gastos de escrituración y reglas de renta vacacional de cada desarrollo. Sin promesas de rendimiento que no se puedan sustentar.',
        mensaje: 'Hola, me interesa invertir en una propiedad en el Caribe mexicano.',
      },
      {
        id: 'propietario',
        boton: 'Ya tengo propiedad',
        titulo: 'Lista para vivirla o rentarla.',
        texto: 'Interiorismo, mobiliario y equipamiento con materiales y acabados que aguantan humedad y salitre.',
        mensaje: 'Hola, ya tengo una propiedad y me interesa el servicio de interiorismo.',
      },
    ] as Perfil[],
  },
  destacadas: { titulo: 'Propiedades seleccionadas', todas: 'Ver todas las propiedades', ejemplo: 'Ejemplo', consultar: 'Precio a consultar', desde: 'Desde' },
  proceso: {
    titulo: 'Cómo trabajamos',
    pasos: [
      { titulo: 'Videollamada', texto: 'Veinte minutos para entender qué buscas, para cuándo y con qué presupuesto.' },
      { titulo: 'Selección', texto: 'Te enviamos solo las opciones que cumplen, con ficha completa y recorrido en video.' },
      { titulo: 'Visita y negociación', texto: 'Agendamos las visitas que valen la pena y negociamos precio y condiciones.' },
      { titulo: 'Cierre y entrega', texto: 'Te acompañamos en la firma ante notario y, si lo quieres, entregamos la propiedad amueblada.' },
    ],
  },
  zonas: {
    titulo: 'Dónde trabajamos',
    ver: 'Ver propiedades',
    notas: {
      tulum: 'Arquitectura contemporánea entre selva y mar.',
      'playa-del-carmen': 'Vida de ciudad a unas calles de la playa.',
      'puerto-aventuras': 'Comunidad residencial con marina y golf.',
      cancun: 'Puerto Cancún y la costa norte.',
      merida: 'Ciudad colonial, casas y terrenos.',
    } as Record<string, string>,
  },
  interiorismo: {
    antetitulo: 'Interiorismo',
    titulo: 'Diseño pensado para el clima del Caribe.',
    texto: 'La costa castiga la madera, los herrajes y los textiles. Diseñamos con materiales que resisten la humedad y el salitre, para que la propiedad se siga viendo bien con los años.',
    servicios: ['Diseño de interiores', 'Mobiliario y decoración', 'Cocinas y carpintería a medida', 'Iluminación', 'Equipamiento para renta vacacional'],
    cta: 'Cotizar interiorismo',
    mensaje: 'Hola, me interesa cotizar un proyecto de interiorismo.',
  },
  firma: {
    titulo: 'Una firma boutique',
    texto: 'Izra Lane une asesoría inmobiliaria e interiorismo en el Caribe mexicano. Trabajamos con pocos clientes a la vez y con desarrolladores que conocemos, para recomendar con criterio y no por volumen.',
  },
  contacto: {
    titulo: 'Hablemos de lo que buscas.',
    texto: 'Agenda una videollamada de veinte minutos, sin compromiso.',
    whatsapp: 'Escribir por WhatsApp',
    correo: 'Enviar correo',
    mensaje: 'Hola, quiero agendar una videollamada con Izra Lane.',
  },
  pie: { lema: 'Bienes raíces e interiorismo en el Caribe mexicano.', derechos: 'Todos los derechos reservados.' },
  flotante: 'WhatsApp',
};

type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'Izra Lane · Mexican Caribbean Real Estate & Interior Design',
    descripcion:
      'Real estate advisory and interior design in Tulum, Playa del Carmen, Cancún, Puerto Aventuras and Mérida, from the search to the keys.',
  },
  nav: { propiedades: 'Properties', interiorismo: 'Interior design', proceso: 'How we work', contacto: 'Contact', idioma: 'Español', saltar: 'Skip to content', principal: 'Main' },
  hero: {
    antetitulo: 'Riviera Maya · Cancún · Mérida',
    titulo: 'Homes in the Mexican Caribbean, chosen with a designer’s eye.',
    texto: 'Real estate advisory and interior design, from the first search to a home that’s ready to live in or rent out.',
    cta: 'Browse properties',
    cta2: 'Book a video call',
    fotoPendiente: 'Photo pending',
  },
  puertas: {
    titulo: 'Two ways to start',
    propiedades: { titulo: 'Properties', texto: 'Pre-construction and move-in ready, for sale and for rent. Full listings with floor plans, payment terms and video tours when available.', cta: 'Browse listings' },
    interiorismo: { titulo: 'Interior design', texto: 'Design, furniture and turnkey setup, whether you’ll live there or rent it out.', cta: 'See the service' },
  },
  perfiles: {
    titulo: 'What brings you to the Caribbean?',
    intro: 'Pick the one closest to you.',
    cta: 'Message us on WhatsApp',
    lista: [
      {
        id: 'extranjero',
        boton: 'I live in the U.S. or Canada',
        titulo: 'Buy in Mexico without flying down every month.',
        texto: 'We shortlist over video call, tour homes on camera for you, and walk you through the bank trust (fideicomiso) and closing with a notary, so your trip is for signing.',
        mensaje: 'Hi, I live abroad and I’m interested in a property in the Mexican Caribbean.',
      },
      {
        id: 'vivir',
        boton: 'I’m relocating',
        titulo: 'A home for real life, not for the photo.',
        texto: 'We match the area and the home to how you’ll actually live: commutes, schools, HOA fees and how construction holds up on the coast.',
        mensaje: 'Hi, I’m relocating and looking for a home in the Mexican Caribbean.',
      },
      {
        id: 'invertir',
        boton: 'I’m investing',
        titulo: 'The full numbers before you commit.',
        texto: 'Pre-construction or move-in ready, with price, payment plan, HOA, closing costs and each development’s short-term rental rules. No return projections we can’t back up.',
        mensaje: 'Hi, I’m interested in investing in property in the Mexican Caribbean.',
      },
      {
        id: 'propietario',
        boton: 'I already own a home',
        titulo: 'Ready to live in or rent out.',
        texto: 'Interior design, furniture and setup, with materials and finishes that stand up to humidity and salt air.',
        mensaje: 'Hi, I already own a property and I’m interested in your interior design service.',
      },
    ],
  },
  destacadas: { titulo: 'Selected properties', todas: 'See all properties', ejemplo: 'Sample', consultar: 'Price on request', desde: 'From' },
  proceso: {
    titulo: 'How we work',
    pasos: [
      { titulo: 'Video call', texto: 'Twenty minutes to understand what you’re after, your timing and your budget.' },
      { titulo: 'Shortlist', texto: 'We send only the homes that fit, each with a full listing and a video tour.' },
      { titulo: 'Visits and negotiation', texto: 'We line up the visits worth your trip and negotiate price and terms.' },
      { titulo: 'Closing and handover', texto: 'We’re with you at the notary and, if you want, hand the home over fully furnished.' },
    ],
  },
  zonas: {
    titulo: 'Where we work',
    ver: 'See properties',
    notas: {
      tulum: 'Contemporary architecture between jungle and sea.',
      'playa-del-carmen': 'City life a few blocks from the beach.',
      'puerto-aventuras': 'Residential community with a marina and golf.',
      cancun: 'Puerto Cancún and the northern coast.',
      merida: 'Colonial city, homes and land.',
    },
  },
  interiorismo: {
    antetitulo: 'Interior design',
    titulo: 'Designed for Caribbean weather.',
    texto: 'Coastal air is hard on wood, hardware and fabrics. We design with materials that resist humidity and salt, so the home still looks right years from now.',
    servicios: ['Interior design', 'Furniture and styling', 'Custom kitchens and millwork', 'Lighting', 'Vacation rental setup'],
    cta: 'Request a quote',
    mensaje: 'Hi, I’d like a quote for an interior design project.',
  },
  firma: {
    titulo: 'A boutique firm',
    texto: 'Izra Lane brings real estate advisory and interior design together in the Mexican Caribbean. We take on a few clients at a time and work with developers we know, so our advice is about fit, not volume.',
  },
  contacto: {
    titulo: 'Tell us what you’re looking for.',
    texto: 'Book a twenty-minute video call. No commitment.',
    whatsapp: 'Message us on WhatsApp',
    correo: 'Send an email',
    mensaje: 'Hi, I’d like to book a video call with Izra Lane.',
  },
  pie: { lema: 'Real estate and interior design in the Mexican Caribbean.', derechos: 'All rights reserved.' },
  flotante: 'WhatsApp',
};

export const textos: Record<Idioma, Textos> = { es, en };
