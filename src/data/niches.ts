// Páginas de venta por rubro (solo en español): /restaurantes y /barberias.
//
// Son el enlace que se manda al prospectar por WhatsApp: le hablan a un solo
// tipo de negocio, muestran el precio de entrada y trabajos reales en línea.
//
// REGLAS: nada inventado. El precio "desde" lo fijó Diego (dic 2026); los
// ejemplos son proyectos publicados en data/projects.ts; los plazos y
// condiciones son los mismos que ya publica el sitio (FAQ y llms.txt).

export interface NicheFaq { q: string; a: string }

export interface Niche {
  slug: 'restaurantes' | 'barberias';
  /** Nombre corto del rubro, para migas y textos. */
  label: string;
  metaTitle: string;
  metaDesc: string;
  kicker: string;
  title: string;
  sub: string;
  priceFrom: number;
  /** Mensaje precargado del botón de WhatsApp. */
  waMsg: string;
  pains: string[];
  includes: { k: string; d: string }[];
  /** Extra que se cotiza aparte (honesto: no entra en el "desde"). */
  extra: { k: string; d: string };
  /** Slugs de data/projects.ts con sitio en línea. */
  examples: string[];
  faq: NicheFaq[];
}

export const PRICE_FROM = 80000;
export const priceLabel = (n: number) => `$${n.toLocaleString('es-CL')}`;

const commonFaq = (rubro: string): NicheFaq[] => [
  {
    q: '¿Cuánto cuesta?',
    a: `Una página como esta parte en ${priceLabel(PRICE_FROM)}. El precio final depende de lo que incluya y te lo damos cerrado, por escrito, antes de empezar. El dominio .cl y el hosting anual se cotizan aparte y te los dejamos claros desde el inicio.`,
  },
  {
    q: '¿Emiten boleta o factura?',
    a: 'Sí. BrandUp es una empresa formalizada: emitimos boleta o factura, como prefieras.',
  },
  {
    q: '¿Cuánto se demora?',
    a: 'Normalmente entre 1 y 2 semanas. Depende sobre todo de qué tan rápido nos mandes las fotos y los datos de tu local.',
  },
  {
    q: '¿Necesito fotos profesionales?',
    a: `No es obligatorio: podemos partir con las fotos que tengas de tu ${rubro}. Si quieres mejorarlas, también hacemos fotos y videos para redes, y eso se cotiza aparte.`,
  },
  {
    q: '¿La página queda a mi nombre?',
    a: 'Sí. El dominio y la página quedan a nombre de tu negocio, con los accesos entregados.',
  },
  {
    q: '¿Y si mi local no está en Maipú?',
    a: 'No hay problema. Trabajamos con todo Santiago y el resto de Chile; todo se coordina por WhatsApp.',
  },
];

export const NICHES: Record<Niche['slug'], Niche> = {
  restaurantes: {
    slug: 'restaurantes',
    label: 'Restaurantes',
    metaTitle: 'Página web para restaurantes en Maipú desde $80.000 | BrandUp',
    metaDesc:
      'Página web para tu restaurante, sushi o local de comida: carta con fotos y precios, pedidos directo a tu WhatsApp, horario y ubicación. Desde $80.000. Emitimos boleta y factura.',
    kicker: 'Restaurantes · Sushi · Comida al paso — Maipú',
    title: 'Página web para tu restaurante',
    sub: 'Tu carta con fotos y precios en un solo link, y los pedidos llegan directo a tu WhatsApp. Sin comisión por pedido.',
    priceFrom: PRICE_FROM,
    waMsg:
      'Hola, vi la página de BrandUp para restaurantes. Tengo un local de comida y me interesa una página web. ¿Me cuentan cómo funciona?',
    pains: [
      'Todos los días te preguntan la carta y los precios por WhatsApp.',
      'Tus fotos y precios están repartidos entre historias, un PDF y el muro de Instagram.',
      'Las apps de delivery se quedan con una comisión de cada pedido.',
      'Cuando te buscan en Google, no aparece nada tuyo con la carta.',
    ],
    includes: [
      { k: 'Carta con fotos y precios', d: 'Ordenada por categorías, para que el cliente encuentre rápido lo que quiere.' },
      { k: 'Pedidos a tu WhatsApp', d: 'Un botón para pedir sin intermediarios ni comisión por pedido.' },
      { k: 'Horario, ubicación y delivery', d: 'Cómo llegar en un toque, cuándo abres y si haces delivery o retiro.' },
      { k: 'Pensada para el celular', d: 'Ahí es donde te buscan: carga rápido y se lee cómoda en el teléfono.' },
      { k: 'Lista para Google', d: 'Título, descripción y datos de tu local bien puestos para aparecer en búsquedas.' },
      { k: 'Un link para todo', d: 'Para tu bio de Instagram, tus estados de WhatsApp y el QR del mesón.' },
    ],
    extra: {
      k: 'Carrito que arma el pedido completo',
      d: 'Como en Kome Sushi: el cliente elige productos y cantidades, y te llega todo ordenado en un solo mensaje. Se cotiza aparte.',
    },
    examples: ['kome-sushi', 'chun-guang'],
    faq: commonFaq('local'),
  },
  barberias: {
    slug: 'barberias',
    label: 'Barberías',
    metaTitle: 'Página web para barberías en Maipú desde $80.000 | BrandUp',
    metaDesc:
      'Página web para tu barbería: servicios y precios, fotos de tus cortes, botón para agendar por WhatsApp, horario y ubicación. Desde $80.000. Emitimos boleta y factura.',
    kicker: 'Barberías · Peluquerías — Maipú',
    title: 'Página web para tu barbería',
    sub: 'Tus servicios y precios a la vista, tus mejores cortes en una galería y un botón para agendar por WhatsApp.',
    priceFrom: PRICE_FROM,
    waMsg:
      'Hola, vi la página de BrandUp para barberías. Tengo una barbería y me interesa una página web. ¿Me cuentan cómo funciona?',
    pains: [
      'Te escriben solo para preguntar precios y horarios disponibles.',
      'Tus mejores cortes se pierden en el muro de Instagram.',
      'Cuando buscan "barbería" en tu comuna, aparecen otros.',
      'No tienes un link serio para mandar cuando alguien pregunta por ti.',
    ],
    includes: [
      { k: 'Servicios y precios', d: 'Corte, barba, perfilado, color: todo claro antes de que te escriban.' },
      { k: 'Agendar por WhatsApp', d: 'Un botón que abre la conversación con el mensaje listo para pedir hora.' },
      { k: 'Galería de tus cortes', d: 'Tus mejores trabajos ordenados, para que el cliente llegue sabiendo lo que quiere.' },
      { k: 'Horario y ubicación', d: 'Cómo llegar en un toque, tus horarios y tus redes.' },
      { k: 'Pensada para el celular', d: 'Ahí es donde te buscan: carga rápido y se ve bien en el teléfono.' },
      { k: 'Lista para Google', d: 'Título, descripción y datos de tu barbería bien puestos para aparecer en búsquedas.' },
    ],
    extra: {
      k: 'Sistema de reservas propio',
      d: 'Como en DH Studio: el cliente elige servicio, barbero, día y hora, y tú manejas la agenda desde un panel. Se cotiza aparte.',
    },
    examples: ['dh-studio', 'kome-sushi', 'chun-guang'],
    faq: commonFaq('barbería'),
  },
};

export const STEPS = [
  { k: 'Nos escribes', d: 'Por WhatsApp, cuéntanos de tu local. Respondemos dentro del día hábil.' },
  { k: 'Te mostramos una idea', d: 'Sin costo, te proponemos cómo se vería tu página.' },
  { k: 'Confirmas y partimos', d: 'Con el precio cerrado y el pago confirmado, empezamos. Emitimos boleta o factura.' },
  { k: 'Tu página en línea', d: 'La publicamos con tu dominio y te dejamos todo listo para compartir.' },
];

export const TRUST = [
  'Empresa formalizada · boleta o factura',
  'Precio cerrado antes de empezar',
  'El dominio y la página quedan a tu nombre',
  'Estamos en Maipú',
];
