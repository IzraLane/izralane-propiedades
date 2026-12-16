// Páginas de servicio y ciudad (SEO). Una búsqueda importante = una página, en español y en inglés,
// con la ciudad en el título. Español primero; el inglés se adapta y lleva su propia URL.
// Reglas: sin precios ni plazos inventados, sin nombrar proveedores, fotos de ambiente solo como ambiente.

import type { Idioma } from './textos';

type Bloque = { titulo: string; texto: string };
type Pregunta = { p: string; r: string };
type Contenido = {
  nav: string; // nombre corto para enlaces
  titulo: string; // <title>
  descripcion: string; // meta description, ~155 caracteres
  miga: string;
  h1: string;
  cursiva: string;
  bajada: string;
  bloques: Bloque[];
  incluyeTitulo: string;
  incluye: string[];
  preguntas: Pregunta[];
  mensaje: string; // WhatsApp
};

export type Pagina = {
  id: string;
  grupo: 'servicio' | 'ciudad';
  ciudad?: 'Playa del Carmen' | 'Tulum' | 'Cancún';
  slug: Record<Idioma, string>;
  foto: string;
  fotoMovil?: string;
  relacionadas: string[];
  t: Record<Idioma, Contenido>;
};

export const paginas: Pagina[] = [
  // ───────────────────────── Servicios ─────────────────────────
  {
    id: 'paquetes',
    grupo: 'servicio',
    slug: { es: 'amueblado-de-departamentos', en: 'condo-furniture-packages' },
    foto: 'sala',
    fotoMovil: 'terraza',
    relacionadas: ['amueblado-playa', 'amueblado-tulum', 'amueblado-cancun', 'muebles'],
    t: {
      es: {
        nav: 'Paquetes de amueblado',
        titulo: 'Paquetes de amueblado de departamentos en Playa del Carmen y Tulum | INTERI',
        descripcion: 'Amueblado de departamentos para Airbnb en Playa del Carmen, Tulum y Cancún: paquetes por tipo de unidad con diseño, muebles, instalación y fotos.',
        miga: 'Paquetes de amueblado',
        h1: 'Tu departamento amueblado,',
        cursiva: 'listo para rentar.',
        bajada: 'Paquetes de amueblado por tipo de unidad para departamentos en Playa del Carmen, Tulum y Cancún: diseño, muebles, blancos, cocina equipada, instalación y fotos. Un solo responsable, aunque vivas fuera de México.',
        bloques: [
          { titulo: 'Dos paquetes, precio por tipo de unidad', texto: 'El paquete Renta es para rentar pronto: muebles de uso rudo para el clima, blancos, cocina equipada, decoración básica, instalación y fotos. El paquete Firma suma diseño propio, dos o tres piezas a medida, iluminación y arte, para el departamento que tiene que destacar en Airbnb o donde vas a vivir. Los dos tienen precio fijo para estudio, 1, 2 y 3 recámaras.' },
          { titulo: 'Por qué no un paquete de catálogo', texto: 'Se entregan muchos departamentos parecidos y todos compiten por los mismos huéspedes. El que se ve mejor en fotos es el que se renta. Por eso cada paquete parte de un diseño para tu unidad y lleva piezas fabricadas aquí, no el mismo set que tiene el departamento de al lado.' },
          { titulo: 'Materiales que aguantan el Caribe', texto: 'La humedad, el salitre y el sol acaban rápido con los muebles de tienda. Elegimos maderas tropicales, telas para exterior, herrajes inoxidables y acabados que se limpian y se reparan, para que el departamento siga viéndose bien temporada tras temporada.' },
        ],
        incluyeTitulo: 'Qué puede incluir',
        incluye: ['Diseño y distribución de la unidad', 'Sala, comedor, recámaras y terraza', 'Blancos y textiles', 'Cocina equipada', 'Iluminación, arte y decoración', 'Piezas a medida (paquete Firma)', 'Instalación y limpieza final', 'Fotos para tu anuncio'],
        preguntas: [
          { p: '¿Cuánto cuesta amueblar un departamento?', r: 'Depende del número de recámaras, del paquete y de las piezas a medida. Después de una videollamada de 20 minutos te mandamos en 48 horas una propuesta con paquete, moodboard y precio.' },
          { p: '¿Puedo hacerlo sin viajar a México?', r: 'Sí. La propuesta se aprueba por videollamada, recibes fotos de avance cada semana y te entregamos la unidad lista. Solo necesitamos acceso al departamento para medir e instalar.' },
          { p: '¿Trabajan con departamentos en preventa?', r: 'Sí. Podemos diseñar desde los planos y tener todo listo para fabricar e instalar cuando te entreguen.' },
          { p: '¿Cómo se paga?', r: 'Con un anticipo antes de medir en sitio. Las fechas de entrega quedan por escrito desde la propuesta.' },
        ],
        mensaje: 'Hola, quiero cotizar un paquete de amueblado para mi departamento.',
      },
      en: {
        nav: 'Furniture packages',
        titulo: 'Condo Furniture Packages in Playa del Carmen & Tulum | INTERI',
        descripcion: 'Turnkey condo furniture packages in Playa del Carmen, Tulum and Cancun, priced by unit type: design, furniture, installation and listing photos. Airbnb-ready.',
        miga: 'Furniture packages',
        h1: 'Your condo, fully furnished',
        cursiva: 'and ready to rent.',
        bajada: 'Furniture packages priced by unit type for condos in Playa del Carmen, Tulum and Cancun: design, furniture, linens, a stocked kitchen, installation and photos. One point of contact, even if you live abroad.',
        bloques: [
          { titulo: 'Two packages, priced by unit type', texto: 'The Rental package gets you renting fast: hard-wearing furniture built for the climate, linens, a stocked kitchen, essential décor, installation and photos. The Signature package adds our own design, two or three custom pieces, lighting and art — for the condo that has to stand out on Airbnb, or the one you’ll live in. Both come at a fixed price for studios, one, two and three bedrooms.' },
          { titulo: 'Why not an off-the-shelf package', texto: 'A lot of similar condos are being delivered, all chasing the same guests. The one that photographs best is the one that books. So every package starts from a design for your unit and includes pieces made locally — not the same set the condo next door has.' },
          { titulo: 'Built for the Caribbean', texto: 'Humidity, salt air and sun wear out store-bought furniture fast. We choose tropical hardwoods, outdoor-grade fabrics, stainless hardware and finishes that can be cleaned and repaired, so the place still looks right season after season.' },
        ],
        incluyeTitulo: 'What it can include',
        incluye: ['Unit design and layout', 'Living, dining, bedrooms and terrace', 'Linens and textiles', 'Fully stocked kitchen', 'Lighting, art and décor', 'Custom pieces (Signature package)', 'Installation and final clean', 'Photos for your listing'],
        preguntas: [
          { p: 'How much does it cost to furnish a condo?', r: 'It depends on the number of bedrooms, the package and any custom pieces. After a 20-minute video call, you get a proposal with package, moodboard and price within 48 hours.' },
          { p: 'Can I do this without flying down?', r: 'Yes. You approve the proposal on a video call, get progress photos every week and we hand over the unit ready to go. We only need access to the condo to measure and install.' },
          { p: 'Do you work with pre-construction condos?', r: 'Yes. We can design from the floor plans and have everything ready to build and install as soon as you get the keys.' },
          { p: 'How does payment work?', r: 'A deposit before we measure on site. Delivery dates are set in writing from the proposal onward.' },
        ],
        mensaje: 'Hi, I’d like a quote for a furniture package for my condo.',
      },
    },
  },
  {
    id: 'desarrollos',
    grupo: 'servicio',
    slug: { es: 'interiorismo-para-desarrollos', en: 'interior-design-for-developers' },
    foto: 'portada',
    fotoMovil: 'portada-movil',
    relacionadas: ['paquetes', 'mobiliario', 'renovacion'],
    t: {
      es: {
        nav: 'Desarrollos',
        titulo: 'Interiorismo para desarrollos y departamento muestra en Riviera Maya | INTERI',
        descripcion: 'Interiorismo para desarrolladoras en Playa del Carmen, Tulum y Cancún: departamento muestra, áreas comunes y paquetes de muebles con precio por unidad.',
        miga: 'Desarrollos',
        h1: 'Interiorismo para',
        cursiva: 'desarrollos.',
        bajada: 'Departamento muestra, áreas comunes y paquetes de muebles con precio por unidad para desarrolladoras en Playa del Carmen, Tulum, Cancún y el resto de la Riviera Maya.',
        bloques: [
          { titulo: 'Un departamento muestra que vende', texto: 'El departamento muestra es la herramienta de venta más fuerte de un desarrollo. Lo diseñamos para el comprador que quieres atraer, inversionista o para vivir, y lo entregamos fabricado, instalado y listo para recorrer y fotografiar.' },
          { titulo: 'Paquetes de muebles para tus compradores', texto: 'Diseñamos un catálogo de paquetes por tipo de unidad que tu equipo ofrece en la venta o en la entrega. Tu comprador recibe su departamento amueblado y tú sumas un argumento de cierre, con precio por unidad según el volumen.' },
          { titulo: 'Áreas comunes y hospitalidad', texto: 'Lobby, roof garden, alberca, gimnasio y coworking con mobiliario de uso rudo para el clima. También renovamos hoteles boutique y rentas administradas por fases, sin cerrar más tiempo del necesario.' },
        ],
        incluyeTitulo: 'Qué hacemos',
        incluye: ['Concepto y paleta del desarrollo', 'Departamento muestra completo', 'Catálogo de paquetes por tipo de unidad', 'FF&E de áreas comunes', 'Fabricación con talleres de la Riviera Maya', 'Instalación con checklist de entrega', 'Calendario por escrito y fotos de avance'],
        preguntas: [
          { p: '¿Qué es FF&E?', r: 'Son los muebles, accesorios y equipo de un proyecto (furniture, fixtures & equipment): todo lo que no es obra. Lo especificamos, lo fabricamos o compramos, y lo instalamos.' },
          { p: '¿Trabajan con desarrollos de cualquier tamaño?', r: 'Sí, desde un solo departamento muestra hasta el amueblado de un lote completo. El precio por unidad baja con el volumen.' },
          { p: '¿Cómo lo ofrece mi equipo de ventas?', r: 'Te damos la ficha de cada paquete, con imágenes y lo que incluye, para que tu equipo lo presente. Nosotros atendemos al comprador hasta la entrega.' },
        ],
        mensaje: 'Hola, soy de una desarrolladora y quiero hablar de interiorismo para nuestro proyecto.',
      },
      en: {
        nav: 'Developments',
        titulo: 'Interior Design for Developers & Model Units in the Riviera Maya | INTERI',
        descripcion: 'Interior design for developers in Playa del Carmen, Tulum and Cancun: model units, amenities FF&E and furniture packages priced per unit for your buyers.',
        miga: 'Developments',
        h1: 'Interior design for',
        cursiva: 'developers.',
        bajada: 'Model units, amenity spaces and per-unit furniture packages for developers in Playa del Carmen, Tulum, Cancun and across the Riviera Maya.',
        bloques: [
          { titulo: 'A model unit that sells', texto: 'The model unit is a development’s strongest sales tool. We design it for the buyer you want to attract — investor or end user — and hand it over built, installed and ready for tours and photography.' },
          { titulo: 'Furniture packages for your buyers', texto: 'We design a catalog of packages by unit type for your sales team to offer at signing or at handover. Your buyer gets a furnished condo, you get one more reason to close, priced per unit according to volume.' },
          { titulo: 'Amenities and hospitality', texto: 'Lobby, rooftop, pool deck, gym and coworking, furnished to stand up to the climate. We also renovate boutique hotels and managed rentals in phases, so you stay closed no longer than you have to.' },
        ],
        incluyeTitulo: 'What we do',
        incluye: ['Concept and palette for the development', 'Fully furnished model unit', 'Package catalog by unit type', 'Amenity FF&E', 'Production with Riviera Maya workshops', 'Installation with a handover checklist', 'Written schedule and progress photos'],
        preguntas: [
          { p: 'What does FF&E cover?', r: 'Furniture, fixtures and equipment — everything that isn’t construction. We specify it, build or source it, and install it.' },
          { p: 'Do you take on projects of any size?', r: 'Yes, from a single model unit to furnishing an entire phase. The per-unit price drops with volume.' },
          { p: 'How does my sales team offer it?', r: 'We give you a sheet for each package, with images and what’s included, for your team to present. We look after the buyer through to handover.' },
        ],
        mensaje: 'Hi, I’m with a developer and I’d like to talk about interiors for our project.',
      },
    },
  },
  {
    id: 'muebles',
    grupo: 'servicio',
    slug: { es: 'muebles-a-medida', en: 'custom-furniture' },
    foto: 'estudio',
    relacionadas: ['cocinas', 'mobiliario', 'interiores-playa'],
    t: {
      es: {
        nav: 'Muebles a medida',
        titulo: 'Muebles a medida en Playa del Carmen, Tulum y Cancún | INTERI',
        descripcion: 'Muebles a medida y carpintería fina en Playa del Carmen, Tulum y Cancún: camas, mesas, libreros y piezas especiales en maderas tropicales, piedra y herrería.',
        miga: 'Muebles a medida',
        h1: 'Muebles a medida,',
        cursiva: 'hechos aquí.',
        bajada: 'Camas, mesas, libreros, bancas, muebles de baño y piezas especiales mandadas a hacer para tu espacio, en maderas tropicales, piedra y herrería, en Playa del Carmen, Tulum y Cancún.',
        bloques: [
          { titulo: 'Diseñados para tu espacio', texto: 'Partimos de la medida real del lugar y de cómo lo vas a usar. Antes de fabricar te mandamos plano y propuesta de materiales, para que sepas exactamente qué vas a recibir.' },
          { titulo: 'Carpintería fina y oficios locales', texto: 'Fabricamos con talleres de carpintería, tapicería, piedra y herrería de la Riviera Maya. Cada pieza tiene cotización cerrada y fecha de entrega por escrito.' },
          { titulo: 'Pensados para la humedad', texto: 'Junto al mar, un mueble de tienda se hincha, se mancha o se oxida en pocos meses. Elegimos maderas y tableros resistentes a la humedad, selladores adecuados y herrajes inoxidables.' },
        ],
        incluyeTitulo: 'Lo que fabricamos',
        incluye: ['Camas y cabeceras', 'Mesas de comedor y de centro', 'Libreros y muebles de TV', 'Bancas y muebles de terraza', 'Muebles de baño', 'Puertas, celosías y paneles', 'Piezas en piedra y herrería'],
        preguntas: [
          { p: '¿Cuánto tarda un mueble a medida?', r: 'Depende de la pieza y del material. La fecha de entrega queda por escrito en la cotización, antes de que des el anticipo.' },
          { p: '¿Qué maderas usan?', r: 'Maderas tropicales como tzalam y parota, y tableros resistentes a la humedad cuando el diseño lo pide. Te mostramos muestras reales antes de fabricar.' },
          { p: '¿Hacen una sola pieza?', r: 'Sí. Cotizamos por pieza, desde una mesa hasta todo el mobiliario de una casa.' },
        ],
        mensaje: 'Hola, quiero cotizar un mueble a medida.',
      },
      en: {
        nav: 'Custom furniture',
        titulo: 'Custom Furniture in Playa del Carmen & Tulum | INTERI',
        descripcion: 'Custom furniture and fine carpentry in Playa del Carmen, Tulum and Cancun: beds, tables, shelving and one-off pieces in tropical hardwoods, stone and metal.',
        miga: 'Custom furniture',
        h1: 'Custom furniture,',
        cursiva: 'made here.',
        bajada: 'Beds, tables, shelving, benches, vanities and one-off pieces made to measure for your space, in tropical hardwoods, stone and metal — in Playa del Carmen, Tulum and Cancun.',
        bloques: [
          { titulo: 'Designed for your space', texto: 'We start from the real dimensions of the room and how you’ll use it. Before anything is built you get drawings and a material proposal, so you know exactly what you’re getting.' },
          { titulo: 'Fine carpentry, local craft', texto: 'We build with Riviera Maya carpentry, upholstery, stone and metal workshops. Every piece has a fixed quote and a delivery date in writing.' },
          { titulo: 'Made for humidity', texto: 'By the sea, store-bought furniture swells, stains or rusts within months. We use moisture-resistant woods and boards, the right sealers and stainless hardware.' },
        ],
        incluyeTitulo: 'What we make',
        incluye: ['Beds and headboards', 'Dining and coffee tables', 'Shelving and media units', 'Benches and terrace furniture', 'Bathroom vanities', 'Doors, screens and panels', 'Stone and metal pieces'],
        preguntas: [
          { p: 'How long does a custom piece take?', r: 'It depends on the piece and the material. The delivery date is written into the quote, before you pay the deposit.' },
          { p: 'Which woods do you use?', r: 'Tropical hardwoods such as tzalam and parota, plus moisture-resistant boards where the design calls for them. You see real samples before anything is built.' },
          { p: 'Do you make single pieces?', r: 'Yes. We quote per piece, from one table to every piece in a house.' },
        ],
        mensaje: 'Hi, I’d like a quote for a custom furniture piece.',
      },
    },
  },
  {
    id: 'mobiliario',
    grupo: 'servicio',
    slug: { es: 'mobiliario-de-diseno', en: 'designer-furniture' },
    foto: 'terraza',
    relacionadas: ['muebles', 'paquetes', 'interiores-tulum'],
    t: {
      es: {
        nav: 'Mobiliario de diseño',
        titulo: 'Muebles de diseño y muebles para exterior en Playa del Carmen y Tulum | INTERI',
        descripcion: 'Muebles de diseño, muebles para exterior, iluminación y textiles en Playa del Carmen, Tulum y Cancún, seleccionados para el clima y entregados e instalados.',
        miga: 'Mobiliario de diseño',
        h1: 'Mobiliario',
        cursiva: 'de diseño.',
        bajada: 'Muebles de interior y exterior, iluminación, textiles y accesorios seleccionados o importados, entregados e instalados en Playa del Carmen, Tulum y Cancún.',
        bloques: [
          { titulo: 'Selección, no catálogo', texto: 'Elegimos cada pieza por cómo se ve, cómo se siente y cuánto aguanta. Combinamos mobiliario importado con piezas hechas a mano en México, para que el espacio no parezca sacado de una tienda.' },
          { titulo: 'Exterior que sí aguanta', texto: 'Terrazas, roof gardens y albercas necesitan muebles para sol, lluvia y salitre: aluminio, teca, fibras sintéticas y telas para exterior. Te decimos qué dura y qué no antes de comprar.' },
          { titulo: 'Ediciones INTERI', texto: 'Tenemos además una colección de piezas hechas a pedido que usamos en nuestros proyectos: bancos, butacas, mesas, lámparas y objetos. Se piden por WhatsApp.' },
        ],
        incluyeTitulo: 'Qué seleccionamos',
        incluye: ['Salas, comedores y recámaras', 'Muebles para exterior y alberca', 'Iluminación decorativa', 'Tapetes, cortinas y textiles', 'Arte y accesorios', 'Entrega, armado e instalación'],
        preguntas: [
          { p: '¿Puedo comprar solo algunas piezas?', r: 'Sí. Puedes pedir piezas sueltas o encargarnos la selección completa de un espacio.' },
          { p: '¿Qué muebles de exterior aguantan junto al mar?', r: 'El aluminio con pintura electrostática, la teca, las fibras sintéticas y las telas acrílicas para exterior funcionan bien. El hierro sin tratar y la madera sin sellar se deterioran rápido.' },
          { p: '¿Los instalan?', r: 'Sí. Entregamos, armamos e instalamos en Playa del Carmen, Tulum y Cancún.' },
        ],
        mensaje: 'Hola, busco muebles de diseño para mi espacio.',
      },
      en: {
        nav: 'Designer furniture',
        titulo: 'Designer & Outdoor Furniture in Playa del Carmen and Tulum | INTERI',
        descripcion: 'Designer furniture, outdoor furniture, lighting and textiles in Playa del Carmen, Tulum and Cancun, chosen for the climate, delivered and installed.',
        miga: 'Designer furniture',
        h1: 'Designer',
        cursiva: 'furniture.',
        bajada: 'Indoor and outdoor furniture, lighting, textiles and objects, curated or imported, delivered and installed in Playa del Carmen, Tulum and Cancun.',
        bloques: [
          { titulo: 'Curated, not catalogued', texto: 'We choose every piece for how it looks, how it feels and how long it lasts. We mix imported furniture with pieces handmade in Mexico, so the space never looks like a showroom.' },
          { titulo: 'Outdoor furniture that lasts', texto: 'Terraces, rooftops and pool decks need furniture for sun, rain and salt air: aluminum, teak, synthetic weaves and outdoor fabrics. We tell you what holds up and what doesn’t before you buy.' },
          { titulo: 'INTERI Editions', texto: 'We also keep a collection of made-to-order pieces we use in our own projects: benches, armchairs, tables, lamps and objects. Ask for them on WhatsApp.' },
        ],
        incluyeTitulo: 'What we source',
        incluye: ['Living, dining and bedroom', 'Outdoor and pool furniture', 'Decorative lighting', 'Rugs, curtains and textiles', 'Art and objects', 'Delivery, assembly and installation'],
        preguntas: [
          { p: 'Can I buy just a few pieces?', r: 'Yes. Order individual pieces or have us source an entire space.' },
          { p: 'Which outdoor furniture holds up by the ocean?', r: 'Powder-coated aluminum, teak, synthetic weaves and outdoor acrylic fabrics all do well. Untreated iron and unsealed wood deteriorate fast.' },
          { p: 'Do you install?', r: 'Yes. We deliver, assemble and install in Playa del Carmen, Tulum and Cancun.' },
        ],
        mensaje: 'Hi, I’m looking for designer furniture for my space.',
      },
    },
  },
  {
    id: 'cocinas',
    grupo: 'servicio',
    slug: { es: 'cocinas-y-closets-a-medida', en: 'custom-kitchens-and-closets' },
    foto: 'paleta',
    relacionadas: ['muebles', 'renovacion', 'interiores-cancun'],
    t: {
      es: {
        nav: 'Cocinas y closets',
        titulo: 'Cocinas y closets a medida en Playa del Carmen, Tulum y Cancún | INTERI',
        descripcion: 'Cocinas integrales, closets, vestidores y alacenas a medida en Playa del Carmen, Tulum y Cancún: diseño, medición en sitio, fabricación e instalación.',
        miga: 'Cocinas y closets',
        h1: 'Cocinas y closets',
        cursiva: 'a medida.',
        bajada: 'Cocinas integrales, closets, vestidores, alacenas y paneles diseñados, fabricados e instalados en Playa del Carmen, Tulum y Cancún.',
        bloques: [
          { titulo: 'Diseño antes que fabricación', texto: 'Una cocina o un closet se usan todos los días durante años. Resolvemos distribución, almacenamiento y acabados en plano, y lo apruebas antes de fabricar.' },
          { titulo: 'Medición milimétrica en sitio', texto: 'Con el anticipo medimos en sitio al milímetro, para que gabinetes, puertas y cubiertas ajusten sin rellenos ni sorpresas el día de la instalación.' },
          { titulo: 'Materiales para la humedad', texto: 'Tableros resistentes a la humedad, cantos bien sellados, herrajes de cierre suave y cubiertas de piedra o cuarzo. En la costa lo primero que falla son los herrajes y los cantos; ahí no se ahorra.' },
        ],
        incluyeTitulo: 'Qué hacemos',
        incluye: ['Cocinas integrales e islas', 'Alacenas y despensas', 'Closets y vestidores', 'Paneles y lambrines', 'Muebles de lavandería', 'Cubiertas de piedra y cuarzo', 'Herrajes y accesorios instalados'],
        preguntas: [
          { p: '¿Cómo cotizan una cocina?', r: 'Con medidas aproximadas y fotos te mandamos una propuesta. Con el anticipo medimos en sitio y fabricamos con fecha de entrega por escrito.' },
          { p: '¿Cambian la cocina de un departamento recién entregado?', r: 'Sí. Es común reemplazar la cocina y los closets de línea por unos a medida, con mejores materiales y más almacenamiento.' },
          { p: '¿Remodelan la cocina completa?', r: 'Sí. Si hay que mover instalaciones o cambiar pisos y recubrimientos, lo coordinamos con especialistas como parte de una remodelación.' },
        ],
        mensaje: 'Hola, quiero cotizar una cocina o un closet a medida.',
      },
      en: {
        nav: 'Kitchens & closets',
        titulo: 'Custom Kitchens & Closets in Playa del Carmen and Tulum | INTERI',
        descripcion: 'Custom kitchens, closets, walk-ins and pantries in Playa del Carmen, Tulum and Cancun: design, on-site measuring, fabrication and installation.',
        miga: 'Kitchens & closets',
        h1: 'Custom kitchens',
        cursiva: 'and closets.',
        bajada: 'Kitchens, closets, walk-ins, pantries and wall panels, designed, built and installed in Playa del Carmen, Tulum and Cancun.',
        bloques: [
          { titulo: 'Designed before it’s built', texto: 'You use a kitchen or a closet every day for years. We work out layout, storage and finishes on paper, and you sign off before anything is built.' },
          { titulo: 'Measured to the millimeter', texto: 'Once the deposit is in, we measure on site to the millimeter, so cabinets, doors and countertops fit without fillers or surprises on install day.' },
          { titulo: 'Materials for humidity', texto: 'Moisture-resistant boards, properly sealed edges, soft-close hardware and stone or quartz countertops. On the coast, hardware and edges are the first to fail — that’s not where to cut costs.' },
        ],
        incluyeTitulo: 'What we do',
        incluye: ['Kitchens and islands', 'Pantries and larders', 'Closets and walk-ins', 'Wall panels and wainscoting', 'Laundry cabinetry', 'Stone and quartz countertops', 'Hardware and fittings installed'],
        preguntas: [
          { p: 'How do you quote a kitchen?', r: 'Send rough measurements and photos and we’ll send a proposal. With the deposit we measure on site and build to a delivery date in writing.' },
          { p: 'Can you replace the kitchen in a newly delivered condo?', r: 'Yes. Swapping builder-grade kitchens and closets for custom ones — better materials, more storage — is one of the things we do most.' },
          { p: 'Do you do full kitchen remodels?', r: 'Yes. If plumbing, electrical, floors or tile need to change, we coordinate the specialists as part of a renovation.' },
        ],
        mensaje: 'Hi, I’d like a quote for a custom kitchen or closet.',
      },
    },
  },
  {
    id: 'renovacion',
    grupo: 'servicio',
    slug: { es: 'remodelacion-de-departamentos', en: 'condo-renovation' },
    foto: 'sala-2',
    relacionadas: ['cocinas', 'paquetes', 'desarrollos'],
    t: {
      es: {
        nav: 'Remodelación',
        titulo: 'Remodelación de departamentos en Playa del Carmen y Tulum | INTERI',
        descripcion: 'Remodelación de departamentos, casas y rentas vacacionales en Playa del Carmen, Tulum y Cancún, con dirección de obra y especialistas en cada oficio.',
        miga: 'Remodelación',
        h1: 'Remodelación,',
        cursiva: 'de la obra a la entrega.',
        bajada: 'Remodelación de departamentos, casas y rentas vacacionales en Playa del Carmen, Tulum y Cancún, con dirección de obra y especialistas en cada oficio.',
        bloques: [
          { titulo: 'Un solo responsable', texto: 'Coordinamos a los especialistas de cada oficio —albañilería, instalaciones, carpintería, piedra, herrería y pintura— y respondemos por el resultado. Tú hablas con una sola persona.' },
          { titulo: 'Remodelar para rentar mejor', texto: 'Un departamento que se ve cansado en fotos pierde reservas. Priorizamos lo que más cambia la percepción —cocina, baños, iluminación y mobiliario— y lo que más sufre con el clima.' },
          { titulo: 'Por fases, sin cerrar meses', texto: 'En hoteles boutique y rentas administradas planeamos la obra por fases, para que sigas operando mientras avanzamos.' },
        ],
        incluyeTitulo: 'Qué incluye',
        incluye: ['Diagnóstico y propuesta', 'Diseño de interiores y planos', 'Dirección de obra', 'Cocinas, baños y carpintería', 'Pisos, recubrimientos y pintura', 'Iluminación', 'Amueblado y entrega'],
        preguntas: [
          { p: '¿Puedo remodelar estando lejos?', r: 'Sí. Recibes fotos de avance cada semana y fechas por escrito. Lo que surja en sitio lo resolvemos nosotros y te consultamos todo lo que cambie el alcance o el precio.' },
          { p: '¿Necesito permiso del condominio?', r: 'Casi todos los condominios piden aviso o aprobación de la obra y tienen horarios. Te ayudamos a preparar lo que pida la administración.' },
          { p: '¿Remodelan hoteles?', r: 'Sí, hoteles boutique y rentas administradas, por fases y con mobiliario de uso rudo.' },
        ],
        mensaje: 'Hola, quiero cotizar una remodelación.',
      },
      en: {
        nav: 'Renovation',
        titulo: 'Condo Renovation & Remodeling in Playa del Carmen and Tulum | INTERI',
        descripcion: 'Condo, home and vacation rental renovation in Playa del Carmen, Tulum and Cancun, with project management and trusted specialists for every trade.',
        miga: 'Renovation',
        h1: 'Renovation,',
        cursiva: 'from build to handover.',
        bajada: 'Renovation of condos, homes and vacation rentals in Playa del Carmen, Tulum and Cancun, with full project management and specialists for every trade.',
        bloques: [
          { titulo: 'One point of accountability', texto: 'We coordinate every trade — masonry, plumbing and electrical, carpentry, stone, metalwork and paint — and answer for the result. You deal with one person.' },
          { titulo: 'Renovate to rent better', texto: 'A condo that looks tired in photos loses bookings. We prioritize what changes perception most — kitchen, bathrooms, lighting and furniture — and what the climate hits hardest.' },
          { titulo: 'In phases, not months closed', texto: 'For boutique hotels and managed rentals we plan the work in phases, so you keep operating while we build.' },
        ],
        incluyeTitulo: 'What’s included',
        incluye: ['Assessment and proposal', 'Interior design and drawings', 'Project management', 'Kitchens, bathrooms and carpentry', 'Floors, tile and paint', 'Lighting', 'Furnishing and handover'],
        preguntas: [
          { p: 'Can I renovate from abroad?', r: 'Yes. You get progress photos every week and dates in writing. We handle whatever comes up on site and check with you on anything that changes scope or price.' },
          { p: 'Do I need HOA approval?', r: 'Most condo associations require notice or approval and set working hours. We help you prepare whatever the building management asks for.' },
          { p: 'Do you renovate hotels?', r: 'Yes — boutique hotels and managed rentals, in phases and with hard-wearing furniture.' },
        ],
        mensaje: 'Hi, I’d like a quote for a renovation.',
      },
    },
  },

  // ─────────────────── Diseño de interiores por ciudad ───────────────────
  {
    id: 'interiores-playa',
    grupo: 'ciudad',
    ciudad: 'Playa del Carmen',
    slug: { es: 'diseno-de-interiores-playa-del-carmen', en: 'interior-designer-playa-del-carmen' },
    foto: 'sala',
    relacionadas: ['amueblado-playa', 'cocinas', 'muebles'],
    t: {
      es: {
        nav: 'Playa del Carmen',
        titulo: 'Diseño de interiores en Playa del Carmen · Interiorista | INTERI',
        descripcion: 'Estudio de interiorismo en Playa del Carmen: diseño de departamentos, casas y rentas vacacionales, muebles a medida, amueblado e instalación.',
        miga: 'Diseño de interiores en Playa del Carmen',
        h1: 'Diseño de interiores',
        cursiva: 'en Playa del Carmen.',
        bajada: 'Estudio de interiorismo en Playa del Carmen para departamentos, casas y rentas vacacionales: diseño, muebles a medida, amueblado e instalación.',
        bloques: [
          { titulo: 'Un estudio en Playa', texto: 'Dirigimos INTERI desde Playa del Carmen, cerca de la obra, de los talleres y de ti. Visitamos, medimos y supervisamos en persona.' },
          { titulo: 'Del centro a Playacar', texto: 'Trabajamos en departamentos cerca de la Quinta Avenida, en Playacar, en los desarrollos nuevos del norte de la ciudad y en casas en privadas. Cada zona tiene su uso y su huésped, y el diseño cambia con ellos.' },
          { titulo: 'Piezas hechas aquí', texto: 'Un paquete de catálogo termina viéndose como todos los demás. Diseñamos y fabricamos con talleres de la Riviera Maya las piezas a medida que hacen que tu espacio sea tuyo.' },
        ],
        incluyeTitulo: 'Qué hacemos en Playa',
        incluye: ['Interiorismo de departamentos y casas', 'Cocinas y closets a medida', 'Muebles a medida', 'Mobiliario de diseño y de exterior', 'Amueblado para renta vacacional', 'Remodelación con dirección de obra'],
        preguntas: [
          { p: '¿Pueden visitar mi departamento?', r: 'Sí. Primero una llamada de 20 minutos para entender el proyecto y mandarte propuesta; con el anticipo vamos a medir en sitio.' },
          { p: '¿Trabajan con departamentos en renta vacacional?', r: 'Sí. Diseñamos pensando en las fotos, en el huésped, en la limpieza y en el mantenimiento.' },
          { p: '¿Hacen proyectos pequeños?', r: 'Sí, desde una pieza a medida hasta una casa completa. Cotizamos según el alcance.' },
          { p: '¿Trabajan en Puerto Aventuras?', r: 'Sí. Desde Playa del Carmen atendemos también Puerto Aventuras y Puerto Morelos.' },
        ],
        mensaje: 'Hola, busco interiorista para un proyecto en Playa del Carmen.',
      },
      en: {
        nav: 'Playa del Carmen',
        titulo: 'Interior Designer in Playa del Carmen | INTERI',
        descripcion: 'Interior design studio in Playa del Carmen for condos, homes and vacation rentals: design, custom furniture, furnishing and installation.',
        miga: 'Interior design in Playa del Carmen',
        h1: 'Interior design',
        cursiva: 'in Playa del Carmen.',
        bajada: 'An interior design studio in Playa del Carmen for condos, homes and vacation rentals: design, custom furniture, furnishing and installation.',
        bloques: [
          { titulo: 'A studio in Playa', texto: 'INTERI is run from Playa del Carmen — close to the site, the workshops and you. We visit, measure and supervise in person.' },
          { titulo: 'From downtown to Playacar', texto: 'We work in condos near Fifth Avenue, in Playacar, in the new developments on the north side of town and in gated-community homes. Each area has its own use and its own guest, and the design follows.' },
          { titulo: 'Pieces made here', texto: 'An off-the-shelf package ends up looking like every other unit. We design and build, with Riviera Maya workshops, the custom pieces that make the space yours.' },
        ],
        incluyeTitulo: 'What we do in Playa',
        incluye: ['Condo and home interiors', 'Custom kitchens and closets', 'Custom furniture', 'Designer and outdoor furniture', 'Vacation rental furnishing', 'Renovation with project management'],
        preguntas: [
          { p: 'Can you visit my condo?', r: 'Yes. First a 20-minute call to understand the project and send a proposal; once the deposit is in, we measure on site.' },
          { p: 'Do you work on vacation rentals?', r: 'Yes. We design around the photos, the guest, cleaning and upkeep.' },
          { p: 'Do you take small projects?', r: 'Yes, from a single custom piece to a whole house. We quote by scope.' },
          { p: 'Do you work in Puerto Aventuras?', r: 'Yes. From Playa del Carmen we also cover Puerto Aventuras and Puerto Morelos.' },
        ],
        mensaje: 'Hi, I’m looking for an interior designer for a project in Playa del Carmen.',
      },
    },
  },
  {
    id: 'interiores-tulum',
    grupo: 'ciudad',
    ciudad: 'Tulum',
    slug: { es: 'diseno-de-interiores-tulum', en: 'interior-designer-tulum' },
    foto: 'terraza',
    relacionadas: ['amueblado-tulum', 'muebles', 'mobiliario'],
    t: {
      es: {
        nav: 'Tulum',
        titulo: 'Diseño de interiores en Tulum · Interiorista | INTERI',
        descripcion: 'Interiorista en Tulum para departamentos, casas y villas: concepto, muebles a medida, amueblado e instalación, también para dueños que viven fuera.',
        miga: 'Diseño de interiores en Tulum',
        h1: 'Diseño de interiores',
        cursiva: 'en Tulum.',
        bajada: 'Interiorismo para departamentos, casas y villas en Tulum: concepto, muebles a medida, amueblado e instalación, con dirección de diseño de Izra Lane.',
        bloques: [
          { titulo: 'Tulum, sin el cliché', texto: 'Tulum tiene un estilo muy reconocible y, por lo mismo, muchos interiores se ven iguales. Partimos de la arquitectura de tu casa o departamento, de su luz y de cómo la vas a usar, y usamos los materiales locales con medida.' },
          { titulo: 'Selva, humedad y sol', texto: 'En Aldea Zamá, La Veleta, Región 15 o cerca de la playa, la humedad es alta todo el año. Elegimos maderas, telas y acabados que respiran y se pueden mantener, y diseñamos pensando en ventilación y sombra.' },
          { titulo: 'Para vivir o para rentar', texto: 'Si es para renta, diseñamos para las fotos, para el huésped y para una limpieza rápida. Si es para vivir, para tu rutina. A veces es las dos cosas, y eso también se diseña.' },
        ],
        incluyeTitulo: 'Qué hacemos en Tulum',
        incluye: ['Concepto y paleta de materiales', 'Distribución y planos', 'Muebles a medida', 'Mobiliario e iluminación', 'Amueblado completo', 'Instalación y entrega'],
        preguntas: [
          { p: '¿Atienden a dueños que no viven en Tulum?', r: 'Sí. Muchos dueños en Tulum viven fuera. Trabajamos por videollamada, con fotos de avance cada semana y entrega lista para vivir o rentar.' },
          { p: '¿Hacen solo el diseño o también la ejecución?', r: 'Las dos cosas. Diseñamos, fabricamos e instalamos, para que no tengas que coordinar a varios proveedores.' },
          { p: '¿Qué estilo hacen?', r: 'No tenemos fórmula. Nos gustan los materiales naturales, la luz filtrada y las piezas hechas a mano, pero cada proyecto parte del espacio y de quien lo va a usar.' },
        ],
        mensaje: 'Hola, busco interiorista para un proyecto en Tulum.',
      },
      en: {
        nav: 'Tulum',
        titulo: 'Interior Designer in Tulum | INTERI',
        descripcion: 'Interior designer in Tulum for condos, homes and villas: concept, custom furniture, furnishing and installation — including for owners who live abroad.',
        miga: 'Interior design in Tulum',
        h1: 'Interior design',
        cursiva: 'in Tulum.',
        bajada: 'Interior design for condos, homes and villas in Tulum: concept, custom furniture, furnishing and installation, with design direction by Izra Lane.',
        bloques: [
          { titulo: 'Tulum, minus the cliché', texto: 'Tulum has an instantly recognizable look — which is exactly why so many interiors end up identical. We start from your home’s architecture, its light and how you’ll live in it, and use local materials with restraint.' },
          { titulo: 'Jungle, humidity and sun', texto: 'In Aldea Zamá, La Veleta, Region 15 or near the beach, humidity is high year-round. We choose woods, fabrics and finishes that breathe and can be maintained, and design around airflow and shade.' },
          { titulo: 'To live in or to rent', texto: 'For a rental, we design for the photos, the guest and a fast turnover clean. For a home, around your routine. Sometimes it’s both — and that can be designed too.' },
        ],
        incluyeTitulo: 'What we do in Tulum',
        incluye: ['Concept and material palette', 'Layout and drawings', 'Custom furniture', 'Furniture and lighting selection', 'Full furnishing', 'Installation and handover'],
        preguntas: [
          { p: 'Do you work with owners who don’t live in Tulum?', r: 'Yes. Many Tulum owners live abroad. We work over video call, send progress photos every week and hand over ready to live in or rent.' },
          { p: 'Do you only design, or build too?', r: 'Both. We design, build and install, so you don’t have to juggle several suppliers.' },
          { p: 'What’s your style?', r: 'We don’t have a formula. We love natural materials, filtered light and handmade pieces, but every project starts from the space and the people who’ll use it.' },
        ],
        mensaje: 'Hi, I’m looking for an interior designer for a project in Tulum.',
      },
    },
  },
  {
    id: 'interiores-cancun',
    grupo: 'ciudad',
    ciudad: 'Cancún',
    slug: { es: 'diseno-de-interiores-cancun', en: 'interior-designer-cancun' },
    foto: 'portada',
    fotoMovil: 'portada-movil',
    relacionadas: ['amueblado-cancun', 'cocinas', 'desarrollos'],
    t: {
      es: {
        nav: 'Cancún',
        titulo: 'Diseño de interiores en Cancún · Interiorista | INTERI',
        descripcion: 'Interiorismo en Cancún y Puerto Morelos para departamentos, casas y desarrollos: diseño, cocinas y muebles a medida, amueblado e instalación.',
        miga: 'Diseño de interiores en Cancún',
        h1: 'Diseño de interiores',
        cursiva: 'en Cancún.',
        bajada: 'Interiorismo para departamentos, casas y desarrollos en Cancún y Puerto Morelos: diseño, cocinas y muebles a medida, amueblado e instalación.',
        bloques: [
          { titulo: 'Interiores a la altura de la vista', texto: 'En la zona hotelera, Puerto Cancún y los desarrollos nuevos hay departamentos con mucha luz y vista al mar o a la laguna. Diseñamos para enmarcar esa vista, no para competir con ella.' },
          { titulo: 'Cocinas y closets que duran', texto: 'Muchas casas y departamentos en Cancún se entregan con cocina y closets de línea. Los rediseñamos a medida, con materiales para la humedad y herrajes que no se oxidan.' },
          { titulo: 'Coordinado de principio a fin', texto: 'Fabricamos con talleres de la Riviera Maya e instalamos en Cancún con supervisión nuestra y un checklist de entrega con fotos.' },
        ],
        incluyeTitulo: 'Qué hacemos en Cancún',
        incluye: ['Interiorismo residencial', 'Cocinas integrales y closets', 'Muebles a medida', 'Amueblado de departamentos', 'Áreas comunes de desarrollos', 'Instalación y entrega'],
        preguntas: [
          { p: '¿Trabajan también en Puerto Morelos?', r: 'Sí. Cubrimos Playa del Carmen, Tulum y Cancún, y también Puerto Morelos y Puerto Aventuras.' },
          { p: '¿Pueden amueblar un departamento para renta en Cancún?', r: 'Sí, con los mismos paquetes por tipo de unidad que usamos en Playa del Carmen y Tulum.' },
          { p: '¿El diseño se puede hacer a distancia?', r: 'Sí. Propuesta por videollamada, fotos de avance cada semana y visitas en sitio para medir, supervisar e instalar.' },
        ],
        mensaje: 'Hola, busco interiorista para un proyecto en Cancún.',
      },
      en: {
        nav: 'Cancun',
        titulo: 'Interior Designer in Cancun | INTERI',
        descripcion: 'Interior design in Cancun and Puerto Morelos for condos, homes and developments: design, custom kitchens and furniture, furnishing and installation.',
        miga: 'Interior design in Cancun',
        h1: 'Interior design',
        cursiva: 'in Cancun.',
        bajada: 'Interior design for condos, homes and developments in Cancun and Puerto Morelos: design, custom kitchens and furniture, furnishing and installation.',
        bloques: [
          { titulo: 'Interiors that live up to the view', texto: 'In the Hotel Zone, Puerto Cancun and the new developments, condos come with lots of light and ocean or lagoon views. We design to frame that view, not to compete with it.' },
          { titulo: 'Kitchens and closets that last', texto: 'Many homes and condos in Cancun are delivered with builder-grade kitchens and closets. We redesign them to measure, with materials made for humidity and hardware that won’t rust.' },
          { titulo: 'Managed start to finish', texto: 'We build with Riviera Maya workshops and install in Cancun under our own supervision, with a photo handover checklist.' },
        ],
        incluyeTitulo: 'What we do in Cancun',
        incluye: ['Residential interiors', 'Kitchens and closets', 'Custom furniture', 'Condo furnishing', 'Development amenities', 'Installation and handover'],
        preguntas: [
          { p: 'Do you also work in Puerto Morelos?', r: 'Yes. We cover Playa del Carmen, Tulum and Cancun, plus Puerto Morelos and Puerto Aventuras.' },
          { p: 'Can you furnish a rental condo in Cancun?', r: 'Yes, with the same unit-type packages we use in Playa del Carmen and Tulum.' },
          { p: 'Can the design be done remotely?', r: 'Yes. Proposal over video call, weekly progress photos, and site visits to measure, supervise and install.' },
        ],
        mensaje: 'Hi, I’m looking for an interior designer for a project in Cancun.',
      },
    },
  },

  // ─────────────────── Amueblado de departamentos por ciudad ───────────────────
  {
    id: 'amueblado-playa',
    grupo: 'ciudad',
    ciudad: 'Playa del Carmen',
    slug: { es: 'amueblado-de-departamentos-playa-del-carmen', en: 'furniture-package-playa-del-carmen' },
    foto: 'terraza',
    relacionadas: ['paquetes', 'interiores-playa', 'cocinas'],
    t: {
      es: {
        nav: 'Amueblado en Playa',
        titulo: 'Paquetes de muebles para departamentos en Playa del Carmen | INTERI',
        descripcion: 'Paquetes de muebles para departamentos en Playa del Carmen, para vivir o rentar: diseño propio, muebles para el clima, cocina equipada, instalación y fotos.',
        miga: 'Amueblado en Playa del Carmen',
        h1: 'Paquetes de muebles',
        cursiva: 'en Playa del Carmen.',
        bajada: 'Amueblado completo de departamentos en Playa del Carmen para vivir o rentar: diseño propio, muebles para el clima, cocina equipada, instalación y fotos.',
        bloques: [
          { titulo: 'Desde Playa, en persona', texto: 'Nuestro estudio está en Playa del Carmen. Medimos, supervisamos la instalación y revisamos cada pieza antes de entregarte el departamento.' },
          { titulo: 'No el mismo departamento que el de al lado', texto: 'En los desarrollos nuevos es común que muchas unidades se amueblen con el mismo paquete de tienda. Los nuestros llevan diseño para tu unidad y, en el paquete Firma, piezas a medida.' },
          { titulo: 'Salitre y uso intenso', texto: 'Cerca del mar el salitre oxida herrajes y lámparas, y la renta vacacional desgasta todo más rápido. Elegimos piezas que se limpian, se reparan y se reponen sin complicaciones.' },
        ],
        incluyeTitulo: 'Qué incluye el paquete',
        incluye: ['Diseño para tu unidad', 'Sala, comedor y recámaras', 'Muebles de terraza', 'Blancos y cocina equipada', 'Iluminación, arte y decoración', 'Instalación y fotos'],
        preguntas: [
          { p: '¿Puedo ajustar lo que incluye el paquete?', r: 'Sí. El paquete es la base y puedes sumar piezas a medida, iluminación, arte o equipamiento.' },
          { p: '¿Trabajan en Playacar y en los desarrollos del norte?', r: 'Sí, en toda Playa del Carmen y alrededores.' },
          { p: '¿Sirve si el departamento es para vivir?', r: 'Sí. El paquete Firma está pensado para quien quiere un departamento con carácter, sea para rentar o para vivir.' },
        ],
        mensaje: 'Hola, quiero amueblar mi departamento en Playa del Carmen.',
      },
      en: {
        nav: 'Furnishing in Playa',
        titulo: 'Condo Furniture Packages in Playa del Carmen | INTERI',
        descripcion: 'Condo furniture packages in Playa del Carmen, to live in or rent: our own design, climate-proof furniture, stocked kitchen, installation and photos.',
        miga: 'Furniture packages in Playa del Carmen',
        h1: 'Furniture packages',
        cursiva: 'in Playa del Carmen.',
        bajada: 'Complete condo furnishing in Playa del Carmen, to live in or to rent: our own design, furniture built for the climate, a stocked kitchen, installation and photos.',
        bloques: [
          { titulo: 'Based in Playa, on site', texto: 'Our studio is in Playa del Carmen. We measure, supervise installation and check every piece before handing over the condo.' },
          { titulo: 'Not the same condo as next door', texto: 'In new developments, dozens of units often get the same store package. Ours are designed for your unit and, in the Signature package, include custom pieces.' },
          { titulo: 'Salt air and heavy use', texto: 'Near the ocean, salt air rusts hardware and lamps, and vacation rentals wear everything faster. We choose pieces that are easy to clean, repair and replace.' },
        ],
        incluyeTitulo: 'What the package includes',
        incluye: ['Design for your unit', 'Living, dining and bedrooms', 'Terrace furniture', 'Linens and stocked kitchen', 'Lighting, art and décor', 'Installation and photos'],
        preguntas: [
          { p: 'Can I adjust what’s in the package?', r: 'Yes. The package is the base; add custom pieces, lighting, art or extra equipment as you like.' },
          { p: 'Do you work in Playacar and the north-side developments?', r: 'Yes, across Playa del Carmen and the surrounding area.' },
          { p: 'Does it work if I’m going to live there?', r: 'Yes. The Signature package is made for a condo with character, whether you rent it or live in it.' },
        ],
        mensaje: 'Hi, I’d like to furnish my condo in Playa del Carmen.',
      },
    },
  },
  {
    id: 'amueblado-tulum',
    grupo: 'ciudad',
    ciudad: 'Tulum',
    slug: { es: 'amueblado-de-departamentos-tulum', en: 'furniture-package-tulum' },
    foto: 'sala-2',
    relacionadas: ['paquetes', 'interiores-tulum', 'mobiliario'],
    t: {
      es: {
        nav: 'Amueblado en Tulum',
        titulo: 'Amueblado de departamentos en Tulum para Airbnb | INTERI',
        descripcion: 'Paquetes para amueblar tu departamento en Tulum y rentarlo en Airbnb: diseño, muebles para el clima, cocina equipada, instalación y fotos. También a distancia.',
        miga: 'Amueblado de departamentos en Tulum',
        h1: 'Amueblado de departamentos',
        cursiva: 'en Tulum.',
        bajada: 'Paquetes de amueblado para departamentos en Tulum, listos para Airbnb: diseño, muebles para el clima, blancos, cocina equipada, instalación y fotos.',
        bloques: [
          { titulo: 'Destacar en un mercado lleno', texto: 'En Tulum cada vez más departamentos compiten por los mismos huéspedes: según Revista Mercado, el inventario en venta pasó de 3,243 viviendas en 2019 a 6,340 en 2023. En ese mercado se renta el departamento que mejor se ve en fotos.' },
          { titulo: 'Amueblado a distancia', texto: 'Si compraste en preventa y vives fuera, no necesitas viajar. Apruebas la propuesta por videollamada, recibes fotos de avance cada semana y te entregamos el departamento listo para recibir huéspedes.' },
          { titulo: 'Hecho para la selva', texto: 'La humedad de Tulum es alta todo el año. Usamos muebles de uso rudo, telas que se lavan y secan rápido y acabados que se pueden mantener entre temporadas.' },
        ],
        incluyeTitulo: 'Qué incluye el paquete',
        incluye: ['Diseño para tu unidad', 'Muebles de interior y terraza', 'Blancos y textiles', 'Cocina equipada', 'Iluminación y decoración', 'Instalación y limpieza final', 'Fotos para tu anuncio'],
        preguntas: [
          { p: '¿Cuánto cuesta amueblar un departamento en Tulum?', r: 'Depende de las recámaras, del paquete (Renta o Firma) y de las piezas a medida. Tras una videollamada de 20 minutos te mandamos la propuesta con precio en 48 horas.' },
          { p: '¿Se coordinan con mi administrador de renta?', r: 'Sí. Coordinamos acceso, entrega e inventario con tu administrador para que el departamento pase directo a operar.' },
          { p: '¿Incluye fotos para Airbnb?', r: 'Sí, el paquete Renta incluye fotos del departamento terminado para tu anuncio.' },
        ],
        mensaje: 'Hola, quiero amueblar mi departamento en Tulum para renta.',
      },
      en: {
        nav: 'Furnishing in Tulum',
        titulo: 'Furniture Packages & Airbnb Furnishing in Tulum | INTERI',
        descripcion: 'Furniture packages to get your Tulum condo Airbnb-ready: design, climate-proof furniture, stocked kitchen, installation and photos. Managed for remote owners.',
        miga: 'Furniture packages in Tulum',
        h1: 'Furniture packages',
        cursiva: 'in Tulum.',
        bajada: 'Furniture packages for Tulum condos, Airbnb-ready: design, climate-proof furniture, linens, a stocked kitchen, installation and photos.',
        bloques: [
          { titulo: 'Standing out in a crowded market', texto: 'More and more Tulum condos are chasing the same guests: according to Revista Mercado, homes for sale went from 3,243 in 2019 to 6,340 in 2023. In that market, the condo that books is the one that photographs best.' },
          { titulo: 'Furnished while you’re away', texto: 'Bought pre-construction and live abroad? No need to fly down. You approve the proposal on a video call, get progress photos every week, and we hand over a condo ready for guests.' },
          { titulo: 'Made for the jungle', texto: 'Tulum is humid year-round. We use hard-wearing furniture, fabrics that wash and dry fast, and finishes that can be kept up between seasons.' },
        ],
        incluyeTitulo: 'What the package includes',
        incluye: ['Design for your unit', 'Indoor and terrace furniture', 'Linens and textiles', 'Fully stocked kitchen', 'Lighting and décor', 'Installation and final clean', 'Photos for your listing'],
        preguntas: [
          { p: 'How much does it cost to furnish a condo in Tulum?', r: 'It depends on the bedrooms, the package (Rental or Signature) and any custom pieces. After a 20-minute video call you get a priced proposal within 48 hours.' },
          { p: 'Will you work with my rental manager?', r: 'Yes. We coordinate access, handover and inventory with your manager so the condo goes straight into operation.' },
          { p: 'Are Airbnb photos included?', r: 'Yes, the Rental package includes photos of the finished condo for your listing.' },
        ],
        mensaje: 'Hi, I’d like to furnish my Tulum condo for rental.',
      },
    },
  },
  {
    id: 'amueblado-cancun',
    grupo: 'ciudad',
    ciudad: 'Cancún',
    slug: { es: 'amueblado-de-departamentos-cancun', en: 'furniture-package-cancun' },
    foto: 'sala',
    relacionadas: ['paquetes', 'interiores-cancun', 'desarrollos'],
    t: {
      es: {
        nav: 'Amueblado en Cancún',
        titulo: 'Amueblado de departamentos en Cancún | INTERI',
        descripcion: 'Amueblado de departamentos en Cancún y Puerto Morelos para renta vacacional, renta larga o para vivir: diseño, muebles, cocina equipada e instalación.',
        miga: 'Amueblado de departamentos en Cancún',
        h1: 'Amueblado de departamentos',
        cursiva: 'en Cancún.',
        bajada: 'Paquetes de amueblado para departamentos en Cancún y Puerto Morelos, para renta vacacional, renta larga o para vivir: diseño, muebles, cocina equipada e instalación.',
        bloques: [
          { titulo: 'Un paquete para cada tipo de renta', texto: 'En Cancún conviven la renta vacacional, la renta por meses y el departamento para vivir. Ajustamos el paquete al uso: más resistencia y fotos para Airbnb, más almacenamiento y comodidad para estancias largas.' },
          { titulo: 'Listo desde el primer día', texto: 'Si te acaban de entregar un departamento nuevo, lo dejamos listo para operar: muebles, blancos, cocina, iluminación y decoración instalados.' },
          { titulo: 'Un solo responsable', texto: 'Diseñamos, compramos, fabricamos e instalamos. Si algo no llega o no ajusta, lo resolvemos nosotros, no tú.' },
        ],
        incluyeTitulo: 'Qué incluye el paquete',
        incluye: ['Diseño para tu unidad', 'Muebles de interior y terraza', 'Blancos y textiles', 'Cocina equipada', 'Iluminación y decoración', 'Instalación y entrega'],
        preguntas: [
          { p: '¿Cuánto cuesta amueblar un departamento en Cancún?', r: 'Depende de las recámaras, del paquete y del uso. Después de una videollamada de 20 minutos te mandamos propuesta con precio en 48 horas.' },
          { p: '¿Amueblan también áreas comunes?', r: 'Sí. Para desarrolladoras hacemos departamento muestra, áreas comunes y paquetes por unidad.' },
          { p: '¿Puedo hacerlo sin estar en Cancún?', r: 'Sí. Todo se aprueba por videollamada y recibes fotos de avance cada semana hasta la entrega.' },
        ],
        mensaje: 'Hola, quiero amueblar mi departamento en Cancún.',
      },
      en: {
        nav: 'Furnishing in Cancun',
        titulo: 'Condo Furniture Packages in Cancun | INTERI',
        descripcion: 'Condo furniture packages in Cancun and Puerto Morelos for vacation rentals, long stays or your own home: design, furniture, stocked kitchen and installation.',
        miga: 'Furniture packages in Cancun',
        h1: 'Furniture packages',
        cursiva: 'in Cancun.',
        bajada: 'Furniture packages for condos in Cancun and Puerto Morelos — for vacation rentals, long stays or your own home: design, furniture, a stocked kitchen and installation.',
        bloques: [
          { titulo: 'A package for every kind of rental', texto: 'Cancun mixes vacation rentals, monthly stays and owner-occupied condos. We tune the package to the use: tougher pieces and photos for Airbnb, more storage and comfort for longer stays.' },
          { titulo: 'Ready from day one', texto: 'Just got the keys to a new condo? We get it ready to operate: furniture, linens, kitchen, lighting and décor, all installed.' },
          { titulo: 'One point of contact', texto: 'We design, source, build and install. If something doesn’t arrive or doesn’t fit, we sort it out — not you.' },
        ],
        incluyeTitulo: 'What the package includes',
        incluye: ['Design for your unit', 'Indoor and terrace furniture', 'Linens and textiles', 'Fully stocked kitchen', 'Lighting and décor', 'Installation and handover'],
        preguntas: [
          { p: 'How much does it cost to furnish a condo in Cancun?', r: 'It depends on the bedrooms, the package and how the condo will be used. After a 20-minute video call you get a priced proposal within 48 hours.' },
          { p: 'Do you furnish amenity spaces too?', r: 'Yes. For developers we do model units, amenities and per-unit packages.' },
          { p: 'Can I do this without being in Cancun?', r: 'Yes. Everything is approved over video call and you get progress photos every week through handover.' },
        ],
        mensaje: 'Hi, I’d like to furnish my condo in Cancun.',
      },
    },
  },
];

export const pagina = (id: string) => {
  const p = paginas.find((x) => x.id === id);
  if (!p) throw new Error(`Página desconocida: ${id}`);
  return p;
};

export const rutaPagina = (p: Pagina, lang: Idioma) => `/${lang}/${p.slug[lang]}/`;
