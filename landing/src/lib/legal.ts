// Aviso de privacidad y términos y condiciones de Izra Lane (izralane.com + listings.izralane.com).
// Responsable: Grupo Guerram, S.A.S. Base: Ley Federal de Protección de Datos Personales en Posesión
// de los Particulares (DOF 20-03-2025). El español es la versión que rige; el inglés es de cortesía.
// Antes de publicar cambios de fondo, conviene que los revise un abogado.

import type { Idioma } from './textos';

export interface Seccion {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  cierre?: string[];
}
export interface Documento {
  titulo: string;
  descripcion: string;
  actualizado: string;
  intro: string[];
  secciones: Seccion[];
}

const responsable = 'Grupo Guerram, S.A.S.';
const domicilio = 'Calle Ónix 402, manzana 40, lote 2, edificio G1, Aldea Tulum, Tulum, Quintana Roo, C.P. 77763, México';
const correo = 'contact@izralane.com';
const whatsapp = '999 638 4689';

const privacidadEs: Documento = {
  titulo: 'Aviso de privacidad',
  descripcion: 'Cómo trata Izra Lane (Grupo Guerram, S.A.S.) tus datos personales.',
  actualizado: 'Última actualización: 6 de diciembre de 2026',
  intro: [
    `${responsable} ("Grupo Guerram"), titular de la marca comercial Izra Lane, con domicilio en ${domicilio}, es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.`,
    `Este aviso aplica a izralane.com, a listings.izralane.com, al WhatsApp de Izra Lane (${whatsapp}), incluido su asistente automatizado, y a cualquier otro medio por el que nos compartas tus datos.`,
  ],
  secciones: [
    {
      titulo: '1. Datos que tratamos',
      lista: [
        'Identificación y contacto: nombre, teléfono o WhatsApp, correo electrónico, ciudad y país de residencia.',
        'Sobre tu búsqueda: tipo de propiedad, zona, presupuesto, plazos, si buscas para vivir o invertir, propiedades favoritas y horarios para citas.',
        'Financieros y patrimoniales, solo si pides apoyo con un crédito: ingresos aproximados, forma de pago, precalificación bancaria o de Infonavit y los documentos que la institución solicite. Antes de tratarlos te pediremos tu consentimiento expreso.',
        'Identificación oficial y datos fiscales cuando la ley lo exige para cerrar una operación inmobiliaria.',
        'Navegación: idioma, perfil que eliges, campaña de la que llegas y páginas que visitas, mediante cookies propias; dirección IP y datos técnicos que registran nuestros proveedores de hospedaje.',
        'Conversaciones: mensajes, notas de voz y archivos que nos envías por WhatsApp o correo.',
      ],
      cierre: ['No solicitamos datos personales sensibles. Te pedimos no enviarlos por estos medios.'],
    },
    {
      titulo: '2. Para qué los usamos',
      parrafos: ['Finalidades necesarias para darte el servicio:'],
      lista: [
        'Responder tus solicitudes y darte información de propiedades, precios y disponibilidad.',
        'Agendar y dar seguimiento a videollamadas y visitas.',
        'Asesorarte en la compra, venta, renta o inversión, y acompañarte hasta la firma y la entrega.',
        'Gestionar, si lo pides, tu precalificación o crédito con instituciones financieras o Infonavit.',
        'Registrarte como cliente ante la desarrolladora o el propietario del inmueble que te interesa.',
        'Preparar tu propuesta de diseño de interiores y, si la contratas, coordinar su ejecución con empresas aliadas.',
        'Cumplir obligaciones legales y fiscales, incluidas las de identificación de clientes en operaciones inmobiliarias.',
      ],
      cierre: [
        'Finalidades adicionales, que no son necesarias y requieren tu consentimiento: enviarte nuevas propiedades y alertas que coincidan con tu búsqueda; invitarte a eventos y contenidos de Izra Lane; y elaborar estadísticas para mejorar el sitio y el servicio.',
        `Puedes negarte a ellas en cualquier momento escribiendo a ${correo} o respondiendo "BAJA" por WhatsApp. Negarte no afecta el servicio que nos pidas.`,
      ],
    },
    {
      titulo: '3. Asistente automatizado en WhatsApp',
      parrafos: [
        'Nuestro WhatsApp puede atenderte primero con un asistente automatizado que usa inteligencia artificial para responder preguntas frecuentes, conocer tu búsqueda y proponerte horarios de cita. Sus respuestas son orientativas: precios, disponibilidad y condiciones las confirma siempre un asesor de Izra Lane.',
        'Puedes pedir hablar con una persona en cualquier momento. Las conversaciones se guardan para darte seguimiento y mejorar las respuestas. El asistente no toma decisiones que produzcan efectos jurídicos sobre ti.',
      ],
    },
    {
      titulo: '4. Con quién compartimos tus datos',
      parrafos: ['Solo lo hacemos cuando es necesario para el servicio que solicitas:'],
      lista: [
        'Desarrolladoras y propietarios de los inmuebles que te interesan, para registrarte como cliente, apartar y formalizar la operación.',
        'Instituciones financieras e Infonavit, si nos pides apoyo con un crédito.',
        'Notarías, para la escrituración.',
        'Empresas aliadas de diseño, mobiliario y construcción, si contratas un proyecto de interiorismo.',
        'Autoridades, cuando una ley o una orden lo exijan.',
      ],
      cierre: [
        `Si no deseas que tus datos se compartan con alguno de ellos, indícalo a ${correo}. Ten en cuenta que, sin esa transferencia, quizá no podamos completar el trámite correspondiente.`,
        'Además, nos apoyamos en proveedores que tratan datos solo por nuestra cuenta y bajo confidencialidad: mensajería, hospedaje web y correo, automatización, herramientas de inteligencia artificial y almacenamiento en la nube. Algunos operan fuera de México.',
      ],
    },
    {
      titulo: '5. Tus derechos',
      parrafos: [
        `Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso (derechos ARCO), así como revocar tu consentimiento o limitar su uso, escribiendo a ${correo} con el asunto "Derechos ARCO".`,
        'Incluye tu nombre, el derecho que quieres ejercer, una descripción clara de los datos y una copia de tu identificación oficial (o la de tu representante y el documento que lo acredite). Te responderemos en un máximo de 20 días hábiles y, si procede, lo haremos efectivo en los 15 días hábiles siguientes.',
      ],
    },
    {
      titulo: '6. Cookies y almacenamiento en tu navegador',
      parrafos: [
        'izralane.com usa cookies propias, compartidas con listings.izralane.com, para recordar tu idioma, el perfil que eliges y la campaña de la que llegas; duran hasta 12 meses.',
        'El listado guarda tus propiedades favoritas solo en tu navegador, sin cuenta ni registro, hasta que decides compartirlas por WhatsApp.',
        'No usamos cookies publicitarias de terceros. Al abrir un video de Instagram dentro del sitio, Instagram puede usar sus propias tecnologías conforme a su política. Puedes borrar o bloquear las cookies desde la configuración de tu navegador.',
      ],
    },
    {
      titulo: '7. Cambios a este aviso',
      parrafos: ['Cualquier cambio se publicará en esta página con su fecha de actualización.'],
    },
    {
      titulo: '8. Autoridad',
      parrafos: [
        'Si consideras que tu derecho a la protección de datos ha sido vulnerado, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno, autoridad en la materia.',
      ],
    },
  ],
};

const privacidadEn: Documento = {
  titulo: 'Privacy notice',
  descripcion: 'How Izra Lane (Grupo Guerram, S.A.S.) handles your personal data.',
  actualizado: 'Last updated: December 6, 2026',
  intro: [
    `${responsable} ("Grupo Guerram"), owner of the Izra Lane brand, located at ${domicilio}, is responsible for your personal data under Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties.`,
    `This notice covers izralane.com, listings.izralane.com, Izra Lane’s WhatsApp line (+52 ${whatsapp}), including its automated assistant, and any other channel you use to share your data with us. The Spanish version governs; this translation is provided for convenience.`,
  ],
  secciones: [
    {
      titulo: '1. What we collect',
      lista: [
        'Identity and contact: name, phone or WhatsApp, email, city and country of residence.',
        'Your search: property type, area, budget, timeline, whether you’re buying to live or invest, saved favorites and preferred meeting times.',
        'Financial details, only if you ask for help with a mortgage: approximate income, payment method, pre-approval and the documents the lender requests. We’ll ask for your express consent first.',
        'Official ID and tax details when the law requires them to close a real estate transaction.',
        'Browsing: language, the profile you choose, the campaign you came from and pages you visit, through first-party cookies; IP address and technical data logged by our hosting providers.',
        'Conversations: messages, voice notes and files you send us by WhatsApp or email.',
      ],
      cierre: ['We don’t request sensitive personal data. Please don’t send it through these channels.'],
    },
    {
      titulo: '2. How we use it',
      parrafos: ['To provide the service you ask for:'],
      lista: [
        'Answer your questions and share property information, pricing and availability.',
        'Schedule and follow up on video calls and showings.',
        'Advise you on buying, selling, renting or investing, and guide you through closing and handover.',
        'Handle, at your request, mortgage pre-approval with lenders or Infonavit.',
        'Register you as a client with the developer or owner of the property you’re interested in.',
        'Prepare your interior design proposal and, if you hire the project, coordinate it with partner firms.',
        'Meet legal and tax obligations, including client identification for real estate transactions.',
      ],
      cierre: [
        'Optional uses, which require your consent: sending new listings and alerts that match your search; inviting you to Izra Lane events and content; and statistics to improve the site and service.',
        `You can opt out at any time by emailing ${correo} or replying "STOP" on WhatsApp. Opting out won’t affect the service you’ve asked for.`,
      ],
    },
    {
      titulo: '3. Automated assistant on WhatsApp',
      parrafos: [
        'Our WhatsApp line may first be answered by an AI-powered assistant that handles common questions, learns what you’re looking for and suggests meeting times. Its answers are for guidance only: an Izra Lane advisor always confirms pricing, availability and terms.',
        'You can ask to speak with a person at any time. Conversations are kept so we can follow up and improve our answers. The assistant makes no decisions with legal effects on you.',
      ],
    },
    {
      titulo: '4. Who we share it with',
      parrafos: ['Only when needed for the service you request:'],
      lista: [
        'Developers and owners of the properties you’re interested in, to register you, reserve and formalize the purchase.',
        'Lenders and Infonavit, if you ask for help with financing.',
        'Notaries, for closing.',
        'Partner design, furnishing and construction firms, if you hire an interior design project.',
        'Authorities, when required by law or court order.',
      ],
      cierre: [
        `If you’d rather we not share your data with any of them, let us know at ${correo}. Without that transfer, we may not be able to complete the related step.`,
        'We also rely on providers that process data only on our behalf and under confidentiality: messaging, web hosting and email, automation, AI tools and cloud storage. Some operate outside Mexico.',
      ],
    },
    {
      titulo: '5. Your rights',
      parrafos: [
        `You can access, correct or delete your data, object to its use, withdraw consent or limit how we use it by emailing ${correo} with the subject "Privacy rights".`,
        'Include your name, the right you want to exercise, a clear description of the data and a copy of your official ID (or your representative’s, with proof of authority). We’ll reply within 20 business days and, where applicable, act on it within the following 15 business days.',
      ],
    },
    {
      titulo: '6. Cookies and browser storage',
      parrafos: [
        'izralane.com uses first-party cookies, shared with listings.izralane.com, to remember your language, the profile you choose and the campaign you came from; they last up to 12 months.',
        'Listings saves your favorites only in your browser, with no account or sign-up, until you choose to share them on WhatsApp.',
        'We don’t use third-party advertising cookies. When you open an Instagram video on the site, Instagram may use its own technologies under its policy. You can clear or block cookies in your browser settings.',
      ],
    },
    {
      titulo: '7. Changes',
      parrafos: ['Any change will be posted on this page with its update date.'],
    },
    {
      titulo: '8. Authority',
      parrafos: ['If you believe your data protection rights have been violated, you may contact Mexico’s Secretaría Anticorrupción y Buen Gobierno.'],
    },
  ],
};

const terminosEs: Documento = {
  titulo: 'Términos y condiciones',
  descripcion: 'Condiciones de uso de izralane.com y listings.izralane.com.',
  actualizado: 'Última actualización: 6 de diciembre de 2026',
  intro: [
    `Izra Lane es una marca comercial de ${responsable}, con domicilio en ${domicilio}. Estos términos regulan el uso de izralane.com, listings.izralane.com y nuestros canales de contacto. Al usarlos, los aceptas.`,
  ],
  secciones: [
    {
      titulo: '1. Nuestro papel',
      parrafos: [
        'Izra Lane brinda asesoría e intermediación inmobiliaria. Salvo que se indique lo contrario, no somos desarrolladores ni propietarios de los inmuebles publicados. La construcción, calidad, entrega, plazos y garantías de cada inmueble corresponden a quien lo vende, conforme a su propio contrato.',
      ],
    },
    {
      titulo: '2. Información de las propiedades',
      lista: [
        'Precios, disponibilidad, superficies, amenidades, fechas de entrega y esquemas de pago provienen de desarrolladores y propietarios y pueden cambiar sin previo aviso.',
        'La información es de carácter informativo y no constituye una oferta vinculante. Confirma siempre las condiciones vigentes por escrito antes de apartar.',
        'Los precios se expresan en pesos mexicanos salvo que se indique otra moneda y, salvo mención expresa, no incluyen gastos notariales, impuestos, cuotas de mantenimiento ni equipamiento.',
        'Renders, fotografías, planos y videos son ilustrativos y pueden diferir del inmueble entregado.',
      ],
    },
    {
      titulo: '3. Sin promesas de rendimiento',
      parrafos: [
        'Nada en nuestros sitios constituye asesoría financiera, fiscal o legal, ni garantiza plusvalía, rentas o rendimientos. Cualquier proyección es una estimación. Te recomendamos apoyarte en tu notario y asesores antes de decidir.',
      ],
    },
    {
      titulo: '4. Apartados y pagos',
      parrafos: [
        'Todo apartado, enganche o pago se rige por el contrato o recibo correspondiente, que indica quién lo recibe y sus condiciones de devolución. Antes de transferir, confirma por escrito el titular de la cuenta.',
      ],
    },
    {
      titulo: '5. Propuesta de diseño de interiores de cortesía',
      lista: [
        'Aplica a clientes que concretan la compra de una propiedad con la asesoría de Izra Lane, una por propiedad.',
        'Comprende una propuesta de diseño de interiores. La ejecución, el mobiliario, los acabados y la obra se cotizan por separado y son opcionales.',
        'Si decides ejecutar el proyecto, lo realizamos junto con nuestro equipo y empresas aliadas, conforme a la cotización y el contrato que firmes.',
        'No es transferible ni canjeable por dinero.',
      ],
    },
    {
      titulo: '6. Citas, WhatsApp y asistente automatizado',
      parrafos: [
        'Las videollamadas y visitas quedan sujetas a confirmación; los horarios se expresan en hora de Cancún salvo que se indique otra zona. Nuestro WhatsApp puede responder primero con un asistente automatizado; sus respuestas son orientativas y un asesor confirma cualquier precio, disponibilidad o condición.',
      ],
    },
    {
      titulo: '7. Favoritos',
      parrafos: ['Los favoritos del listado se guardan en tu navegador y pueden perderse si borras sus datos o cambias de dispositivo.'],
    },
    {
      titulo: '8. Propiedad intelectual',
      parrafos: [
        'La marca Izra Lane, los textos, el diseño y el código de los sitios pertenecen a Grupo Guerram. Fotografías, renders y materiales de los desarrollos pertenecen a sus titulares y se usan con fines de comercialización. No está permitido copiarlos ni usarlos con fines comerciales sin autorización.',
      ],
    },
    {
      titulo: '9. Sitios de terceros',
      parrafos: ['Los enlaces a Instagram, WhatsApp u otros sitios se rigen por las condiciones y políticas de cada uno.'],
    },
    {
      titulo: '10. Responsabilidad',
      parrafos: [
        'Procuramos que la información esté actualizada, pero no garantizamos que esté libre de errores ni que los sitios funcionen sin interrupciones. No respondemos por decisiones tomadas solo con base en la información publicada sin confirmarla con un asesor.',
      ],
    },
    {
      titulo: '11. Datos personales',
      parrafos: ['El tratamiento de tus datos se describe en nuestro Aviso de privacidad.'],
    },
    {
      titulo: '12. Cambios, ley y jurisdicción',
      parrafos: [
        'Podemos actualizar estos términos; la versión vigente es la publicada en esta página. Se rigen por las leyes de México y, para su interpretación, las partes se someten a los tribunales competentes de Quintana Roo, sin perjuicio de los derechos que te otorga la Ley Federal de Protección al Consumidor.',
        `Dudas: ${correo} o WhatsApp ${whatsapp}.`,
      ],
    },
  ],
};

const terminosEn: Documento = {
  titulo: 'Terms and conditions',
  descripcion: 'Terms of use for izralane.com and listings.izralane.com.',
  actualizado: 'Last updated: December 6, 2026',
  intro: [
    `Izra Lane is a brand of ${responsable}, located at ${domicilio}. These terms govern your use of izralane.com, listings.izralane.com and our contact channels. By using them, you agree to these terms. The Spanish version governs; this translation is provided for convenience.`,
  ],
  secciones: [
    {
      titulo: '1. Our role',
      parrafos: [
        'Izra Lane provides real estate advisory and brokerage. Unless stated otherwise, we are not the developer or owner of the properties shown. Construction, quality, delivery, timelines and warranties are the seller’s responsibility under their own contract.',
      ],
    },
    {
      titulo: '2. Property information',
      lista: [
        'Pricing, availability, square footage, amenities, delivery dates and payment plans come from developers and owners and may change without notice.',
        'Information is provided for reference only and is not a binding offer. Always confirm current terms in writing before placing a reservation.',
        'Prices are in Mexican pesos unless another currency is shown and, unless stated, exclude closing costs, taxes, HOA fees and furnishing.',
        'Renderings, photos, floor plans and videos are illustrative and may differ from the delivered property.',
      ],
    },
    {
      titulo: '3. No promised returns',
      parrafos: [
        'Nothing on our sites is financial, tax or legal advice, nor a guarantee of appreciation, rental income or returns. Any projection is an estimate. Please rely on your notary and advisors before deciding.',
      ],
    },
    {
      titulo: '4. Reservations and payments',
      parrafos: [
        'Any reservation, down payment or payment is governed by its contract or receipt, which states who receives it and its refund terms. Before wiring funds, confirm the account holder in writing.',
      ],
    },
    {
      titulo: '5. Complimentary interior design proposal',
      lista: [
        'Available to clients who complete a property purchase with Izra Lane’s guidance, one per property.',
        'It covers an interior design proposal. Execution, furniture, finishes and construction are quoted separately and are optional.',
        'If you go ahead with the project, we deliver it with our team and partner firms under the quote and contract you sign.',
        'It is non-transferable and has no cash value.',
      ],
    },
    {
      titulo: '6. Meetings, WhatsApp and automated assistant',
      parrafos: [
        'Video calls and showings are subject to confirmation; times are in Cancún time unless another time zone is shown. Our WhatsApp line may first reply through an automated assistant; its answers are for guidance only and an advisor confirms any pricing, availability or terms.',
      ],
    },
    {
      titulo: '7. Favorites',
      parrafos: ['Saved favorites live in your browser and may be lost if you clear its data or switch devices.'],
    },
    {
      titulo: '8. Intellectual property',
      parrafos: [
        'The Izra Lane brand and the sites’ text, design and code belong to Grupo Guerram. Photos, renderings and project materials belong to their owners and are used for marketing purposes. They may not be copied or used commercially without permission.',
      ],
    },
    {
      titulo: '9. Third-party sites',
      parrafos: ['Links to Instagram, WhatsApp or other sites are governed by their own terms and policies.'],
    },
    {
      titulo: '10. Liability',
      parrafos: [
        'We work to keep information current but don’t guarantee it is error-free or that the sites will run without interruption. We are not liable for decisions made solely on published information without confirming it with an advisor.',
      ],
    },
    {
      titulo: '11. Personal data',
      parrafos: ['How we handle your data is explained in our Privacy notice.'],
    },
    {
      titulo: '12. Changes, governing law and jurisdiction',
      parrafos: [
        'We may update these terms; the current version is the one posted here. They are governed by the laws of Mexico, and the parties submit to the competent courts of Quintana Roo, without prejudice to your rights under Mexico’s Federal Consumer Protection Law.',
        `Questions: ${correo} or WhatsApp +52 ${whatsapp}.`,
      ],
    },
  ],
};

export const legal: Record<'privacidad' | 'terminos', Record<Idioma, Documento>> = {
  privacidad: { es: privacidadEs, en: privacidadEn },
  terminos: { es: terminosEs, en: terminosEn },
};
