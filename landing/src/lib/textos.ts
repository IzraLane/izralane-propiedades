// Todos los textos de la landing. Español primero; el inglés se adapta, no se traduce literal.
// Poco texto a propósito: la landing presenta la marca y reparte a WhatsApp, al listado o a interiorismo.

export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const otroIdioma = (l: Idioma): Idioma => (l === 'es' ? 'en' : 'es');

export interface Perfil {
  id: string;
  boton: string;
  texto: string;
  mensaje: string;
}

const es = {
  meta: {
    titulo: 'Izra Lane · Bienes raíces e interiorismo en el Caribe mexicano',
    descripcion:
      'Preventas, exclusivas y entrega inmediata en Tulum, Playa del Carmen, Cancún, Puerto Aventuras y Mérida, con interiorismo propio.',
  },
  nav: { propiedades: 'Propiedades', interiorismo: 'Interior Design', whatsapp: 'WhatsApp', idioma: 'English', saltar: 'Saltar al contenido', principal: 'Principal' },
  hero: {
    marca: 'Izra Lane',
    oficio: 'Bienes raíces · Interior Design',
    titulo: 'Bienes raíces en el Caribe mexicano.',
    bajada: 'Preventas y exclusivas en Tulum, Playa del Carmen, Cancún y Mérida.',
    cta: 'Ver propiedades',
    cta2: 'Escribir por WhatsApp',
    fotoPendiente: 'Video pendiente',
  },
  banda: ['Bienes raíces de lujo en el Caribe mexicano', 'Preventas y exclusivas', 'Interior Design', 'Tulum · Playa del Carmen · Cancún · Mérida'],
  destacadas: { titulo: 'Propiedades seleccionadas', todas: 'Ver todas', ejemplo: 'Ejemplo', consultar: 'Precio a consultar', desde: 'Desde' },
  puertas: {
    propiedades: { titulo: 'Propiedades', texto: 'Preventa, exclusivas y entrega inmediata.', cta: 'Explorar el listado' },
    interiorismo: { titulo: 'Interior Design', texto: 'Diseño, mobiliario y equipamiento para vivir o rentar.', cta: 'Ver proyectos' },
    fotoPendiente: 'Foto pendiente',
  },
  instagram: { titulo: 'Recorridos recientes', ver: 'Ver video', cerrar: 'Cerrar', pendiente: 'Reel' },
  sobre: {
    antetitulo: 'Sobre mí',
    nombre: 'Israel Ramírez',
    cargo: 'Asesor inmobiliario · Diseñador de interiores',
    texto: [
      'Soy asesor de bienes raíces con más de 10 años en el mercado y diseñador de profesión. Dirijo mi propia agencia inmobiliaria y mi propio estudio de diseño de interiores en el Caribe mexicano.',
      'Acompaño a compradores e inversionistas en Tulum, Playa del Carmen, Cancún y Mérida: desde encontrar la propiedad correcta, con acceso a preventas y exclusivas, hasta la firma ante notario. Y si lo quieres, la diseñamos juntos.',
      'Mi objetivo es que tu nueva propiedad, o la que ya tienes, se convierta en tu templo.',
    ],
  },
  contacto: {
    titulo: '¿Qué te trae al Caribe?',
    cta: 'Escribir por WhatsApp',
    general: 'Hola, me interesa una propiedad en el Caribe mexicano.',
    perfiles: [
      {
        id: 'eeuu',
        boton: 'Vivo en Estados Unidos',
        texto: 'Te mostramos opciones por videollamada y coordinamos todo para que viajes solo a firmar. También revisamos si puedes usar Infonavit o crédito hipotecario.',
        mensaje: 'Hola, vivo en Estados Unidos y me interesa una propiedad en el Caribe mexicano.',
      },
      {
        id: 'vivir',
        boton: 'Busco dónde vivir',
        texto: 'Zona y propiedad según tu día a día, con opción de crédito hipotecario o Infonavit.',
        mensaje: 'Hola, busco una propiedad para vivir en el Caribe mexicano.',
      },
      {
        id: 'invertir',
        boton: 'Quiero invertir',
        texto: 'Preventas y exclusivas con los números completos antes de decidir.',
        mensaje: 'Hola, me interesa invertir en una propiedad en el Caribe mexicano.',
      },
      {
        id: 'propietario',
        boton: 'Ya tengo propiedad',
        texto: 'Interiorismo y equipamiento para vivirla o rentarla.',
        mensaje: 'Hola, ya tengo una propiedad y me interesa el servicio de interiorismo.',
      },
    ] as Perfil[],
  },
  pie: { lema: 'Bienes raíces e interiorismo en el Caribe mexicano.', derechos: 'Todos los derechos reservados.' },
};

type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'Izra Lane · Mexican Caribbean Real Estate & Interior Design',
    descripcion:
      'Pre-construction, exclusive and move-in ready homes in Tulum, Playa del Carmen, Cancún, Puerto Aventuras and Mérida, with in-house interior design.',
  },
  nav: { propiedades: 'Properties', interiorismo: 'Interior Design', whatsapp: 'WhatsApp', idioma: 'Español', saltar: 'Skip to content', principal: 'Main' },
  hero: {
    marca: 'Izra Lane',
    oficio: 'Real Estate · Interior Design',
    titulo: 'Mexican Caribbean real estate.',
    bajada: 'Pre-construction and exclusive homes in Tulum, Playa del Carmen, Cancún and Mérida.',
    cta: 'Browse properties',
    cta2: 'Message us on WhatsApp',
    fotoPendiente: 'Video pending',
  },
  banda: ['Luxury real estate in the Mexican Caribbean', 'Pre-construction & exclusives', 'Interior Design', 'Tulum · Playa del Carmen · Cancún · Mérida'],
  destacadas: { titulo: 'Selected properties', todas: 'See all', ejemplo: 'Sample', consultar: 'Price on request', desde: 'From' },
  puertas: {
    propiedades: { titulo: 'Properties', texto: 'Pre-construction, exclusives and move-in ready.', cta: 'Browse listings' },
    interiorismo: { titulo: 'Interior Design', texto: 'Design, furniture and turnkey setup to live in or rent out.', cta: 'See projects' },
    fotoPendiente: 'Photo pending',
  },
  instagram: { titulo: 'Recent tours', ver: 'Watch video', cerrar: 'Close', pendiente: 'Reel' },
  sobre: {
    antetitulo: 'About me',
    nombre: 'Israel Ramírez',
    cargo: 'Real estate advisor · Interior designer',
    texto: [
      'I’m a real estate advisor with more than 10 years in the market and a designer by training. I run my own real estate agency and my own interior design studio in the Mexican Caribbean.',
      'I work with buyers and investors in Tulum, Playa del Carmen, Cancún and Mérida, from finding the right property, including pre-construction and exclusive listings, to closing with the notary. And if you’d like, we design it together.',
      'My goal is simple: to turn your new home, or the one you already own, into your sanctuary.',
    ],
  },
  contacto: {
    titulo: 'What brings you to the Caribbean?',
    cta: 'Message us on WhatsApp',
    general: 'Hi, I’m interested in a property in the Mexican Caribbean.',
    perfiles: [
      {
        id: 'extranjero',
        boton: 'I live in the U.S. or Canada',
        texto: 'We shortlist over video call and handle the bank trust (fideicomiso) and closing, so you only fly down to sign.',
        mensaje: 'Hi, I live abroad and I’m interested in a property in the Mexican Caribbean.',
      },
      {
        id: 'vivir',
        boton: 'I’m relocating',
        texto: 'The right area and home for how you’ll actually live.',
        mensaje: 'Hi, I’m relocating and looking for a home in the Mexican Caribbean.',
      },
      {
        id: 'invertir',
        boton: 'I’m investing',
        texto: 'Pre-construction and exclusives, with the full numbers before you commit.',
        mensaje: 'Hi, I’m interested in investing in property in the Mexican Caribbean.',
      },
      {
        id: 'propietario',
        boton: 'I already own a home',
        texto: 'Interior design and setup to live in or rent out.',
        mensaje: 'Hi, I already own a property and I’m interested in your interior design service.',
      },
    ],
  },
  pie: { lema: 'Real estate and interior design in the Mexican Caribbean.', derechos: 'All rights reserved.' },
};

export const textos: Record<Idioma, Textos> = { es, en };
