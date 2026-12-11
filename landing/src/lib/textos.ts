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

// Bloques de "Detrás de Izra Lane": subtítulo (h3, ayuda al SEO) + texto corto.
// **palabras** = concepto clave, en negritas para que el ojo lo capte al escanear.
export interface Pilar {
  titulo: string;
  texto: string;
}

const es = {
  meta: {
    titulo: 'Izra Lane · Bienes raíces en Playa del Carmen y el Caribe mexicano',
    descripcion:
      'Departamentos y casas de entrega inmediata y preventa en Playa del Carmen, Tulum, Cancún y Mérida, con diseño de interiores propio.',
  },
  nav: { propiedades: 'Propiedades', interiorismo: 'Interior Design', whatsapp: 'WhatsApp', idioma: 'English', saltar: 'Saltar al contenido', principal: 'Principal' },
  hero: {
    marca: 'Izra Lane',
    oficio: 'Bienes raíces · Interior Design',
    titulo: 'Bienes raíces en el Caribe mexicano.',
    bajada: 'Entrega inmediata y preventas en Playa del Carmen, Tulum, Cancún y Mérida.',
    cta: 'Ver propiedades',
    cta2: 'Escribir por WhatsApp',
    fotoPendiente: 'Video pendiente',
    baja: 'Desliza',
  },
  banda: ['Bienes raíces de lujo en el Caribe mexicano', 'Entrega inmediata y preventas', 'Interior Design', 'Playa del Carmen · Tulum · Cancún · Mérida'],
  destacadas: { antetitulo: 'Una muestra del listado', titulo: 'Propiedades destacadas', todas: 'Ver todas', ejemplo: 'Ejemplo', consultar: 'Precio a consultar', desde: 'Desde', fin: 'Ver todas las propiedades', finAnte: 'Listado completo' },
  puertas: {
    propiedades: { titulo: 'Propiedades', texto: 'Entrega inmediata, preventas y exclusivas.', cta: 'Explorar el listado' },
    interiorismo: { titulo: 'Interior Design', texto: 'Diseño, mobiliario y equipamiento para vivir o rentar.', cta: 'Ver proyectos' },
    fotoPendiente: 'Foto pendiente',
  },
  instagram: { titulo: 'Recorridos recientes', ver: 'Ver video', cerrar: 'Cerrar', pendiente: 'Reel', previo: 'Vista previa con fotos del listado, hasta conectar Instagram.', seguir: 'Sígueme en Instagram', arrastra: 'Arrastra las fotos o tócalas para ver el video.' },
  sobre: {
    antetitulo: 'Quién soy',
    nombre: 'Detrás de Izra Lane',
    cargo: 'Asesoría inmobiliaria · Diseño de interiores',
    entrada: 'Una propiedad puede ser el inicio de una gran inversión o el origen de una nueva forma de vivir.',
    pilares: [
      {
        titulo: 'Asesor inmobiliario y diseñador',
        texto: 'Más de **10 años en bienes raíces** y diseñador de profesión. Elijo propiedades por su **arquitectura**, su **distribución** y su **plusvalía**.',
      },
      {
        titulo: 'Playa del Carmen, Tulum, Cancún y Mérida',
        texto: 'Te acompaño a encontrar tu **casa o tu inversión**: **preventas**, **entrega inmediata** y propiedades de lujo seleccionadas en la Riviera Maya y Yucatán.',
      },
      {
        titulo: 'Diseño de interiores de cortesía',
        texto: 'Como parte de la postventa recibes una **propuesta completa de interiorismo**. Con mi equipo y empresas aliadas, la llevamos hasta la **entrega llave en mano**.',
      },
    ] as Pilar[],
    cierre: 'Lo extraordinario está en lo que transformamos a partir de ella. Hagamos de tu nueva propiedad, o de la que ya tienes, tu templo.',
    cta: 'Solicita una consulta personalizada',
    ctaMensaje: 'Hola, me gustaría solicitar una consulta personalizada con Izra Lane.',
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
        texto: 'Entrega inmediata, preventas y exclusivas, con los números completos antes de decidir.',
        mensaje: 'Hola, me interesa invertir en una propiedad en el Caribe mexicano.',
      },
      {
        id: 'propietario',
        boton: 'Ya tengo propiedad',
        texto: 'Interiorismo y equipamiento para vivirla o rentarla.',
        mensaje: 'Hola, ya tengo una propiedad y me interesa el servicio de interiorismo.',
      },
      {
        id: 'vacaciones',
        boton: 'Busco casa de vacaciones',
        texto: 'Una segunda casa para tus temporadas en el Caribe, que puedas rentar mientras no estás.',
        mensaje: 'Hola, busco una casa de vacaciones en el Caribe mexicano.',
      },
      {
        id: 'retiro',
        boton: 'Pienso en mi retiro',
        texto: 'Zonas tranquilas, bien conectadas y con servicios cerca, para vivir a tu ritmo.',
        mensaje: 'Hola, busco una propiedad para mi retiro en el Caribe mexicano.',
      },
    ] as Perfil[],
  },
  pie: { lema: 'Bienes raíces e interiorismo en el Caribe mexicano.', derechos: 'Todos los derechos reservados.' },
};

type Textos = typeof es;

const en: Textos = {
  meta: {
    titulo: 'Izra Lane · Playa del Carmen & Mexican Caribbean Real Estate',
    descripcion:
      'Move-in ready and pre-construction condos and homes in Playa del Carmen, Tulum, Cancún and Mérida, with in-house interior design.',
  },
  nav: { propiedades: 'Properties', interiorismo: 'Interior Design', whatsapp: 'WhatsApp', idioma: 'Español', saltar: 'Skip to content', principal: 'Main' },
  hero: {
    marca: 'Izra Lane',
    oficio: 'Real Estate · Interior Design',
    titulo: 'Mexican Caribbean real estate.',
    bajada: 'Move-in ready and pre-construction homes in Playa del Carmen, Tulum, Cancún and Mérida.',
    cta: 'Browse properties',
    cta2: 'Message us on WhatsApp',
    fotoPendiente: 'Video pending',
    baja: 'Scroll',
  },
  banda: ['Luxury real estate in the Mexican Caribbean', 'Move-in ready & pre-construction', 'Interior Design', 'Playa del Carmen · Tulum · Cancún · Mérida'],
  destacadas: { antetitulo: 'A glimpse of our listings', titulo: 'Featured properties', todas: 'See all', ejemplo: 'Sample', consultar: 'Price on request', desde: 'From', fin: 'See every property', finAnte: 'Full listings' },
  puertas: {
    propiedades: { titulo: 'Properties', texto: 'Move-in ready, pre-construction and exclusives.', cta: 'Browse listings' },
    interiorismo: { titulo: 'Interior Design', texto: 'Design, furniture and turnkey setup to live in or rent out.', cta: 'See projects' },
    fotoPendiente: 'Photo pending',
  },
  instagram: { titulo: 'Recent tours', ver: 'Watch video', cerrar: 'Close', pendiente: 'Reel', previo: 'Preview with listing photos until Instagram is connected.', seguir: 'Follow along on Instagram', arrastra: 'Drag the photos around, or tap one to watch.' },
  sobre: {
    antetitulo: 'About me',
    nombre: 'Behind Izra Lane',
    cargo: 'Real estate advisory · Interior design',
    entrada: 'A property can be the start of a great investment or the beginning of a new way of living.',
    pilares: [
      {
        titulo: 'Real estate advisor and designer',
        texto: '**10+ years in real estate** and a designer by training. I choose properties for their **architecture**, their **layout** and their **appreciation**.',
      },
      {
        titulo: 'Playa del Carmen, Tulum, Cancún and Mérida',
        texto: 'I’ll guide you to the right **home or investment**: **pre-construction**, **move-in ready** and hand-picked luxury properties across the Riviera Maya and Yucatán.',
      },
      {
        titulo: 'Interior design, on us',
        texto: 'After closing you receive a **complete interior design proposal** at no cost. With my team and partner firms, we take it all the way to **turnkey**.',
      },
    ],
    cierre: 'What makes it extraordinary is what we create from it. Let’s make your new home, or the one you already own, your sanctuary.',
    cta: 'Book a private consultation',
    ctaMensaje: 'Hi, I’d like to book a private consultation with Izra Lane.',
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
        texto: 'Move-in ready, pre-construction and exclusives, with the full numbers before you commit.',
        mensaje: 'Hi, I’m interested in investing in property in the Mexican Caribbean.',
      },
      {
        id: 'propietario',
        boton: 'I already own a home',
        texto: 'Interior design and setup to live in or rent out.',
        mensaje: 'Hi, I already own a property and I’m interested in your interior design service.',
      },
      {
        id: 'vacaciones',
        boton: 'I want a vacation home',
        texto: 'A second home for your time in the Caribbean, one you can rent out while you’re away.',
        mensaje: 'Hi, I’m looking for a vacation home in the Mexican Caribbean.',
      },
      {
        id: 'retiro',
        boton: 'I’m planning to retire',
        texto: 'Quiet, well-connected areas with everything close by, so you can live at your own pace.',
        mensaje: 'Hi, I’m looking for a property to retire to in the Mexican Caribbean.',
      },
    ],
  },
  pie: { lema: 'Real estate and interior design in the Mexican Caribbean.', derechos: 'All rights reserved.' },
};

export const textos: Record<Idioma, Textos> = { es, en };
