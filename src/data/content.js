// ============================================================
// content.js — Contenido editable de la Floristería
// ============================================================

export const content = {

  business: {
    name:        "{{Nombre de la Floristería}}",
    tagline:     "{{Flores que hablan cuando las palabras no alcanzan}}",
    description: "{{Floristería boutique especializada en arreglos florales a medida para toda ocasión. Flores frescas de temporada, entrega a domicilio y atención personalizada.}}",
    phone:       "{{+52 55 0000 0000}}",
    whatsapp:    "{{5215500000000}}",
    email:       "{{hola@tufloreria.com}}",
    address:     "{{Calle y número, Colonia}}",
    city:        "{{Ciudad, Estado}}",
    hours: {
      weekdays: "Lunes a Sábado: 9:00 – 20:00",
      sunday:   "Domingo: 10:00 – 15:00",
    },
    social: {
      instagram: "{{https://instagram.com/tufloreria}}",
      facebook:  "{{https://facebook.com/tufloreria}}",
      tiktok:    "{{https://tiktok.com/@tufloreria}}",
    },
    delivery: "{{Entrega a domicilio disponible — Ciudad y área metropolitana}}",
  },

  // Hero
  hero: {
    eyebrow:    "✦ Arreglos florales a medida",
    headline:   "{{Flores que\nEnamoran}}",
    subheadline:"{{Cada arreglo es una historia. Diseñamos flores frescas de temporada para los momentos que más importan.}}",
    cta: { primary: "Ver Catálogo", secondary: "Pedir por WhatsApp" },
    image: "https://images.unsplash.com/photo-1487530811015-780843ec12b8?w=1600&q=85",
    badge: "🌸 Entrega el mismo día",
    stats: [
      { value: "{{+500}}", label: "Arreglos entregados" },
      { value: "{{100%}}", label: "Flores frescas"      },
      { value: "{{4.9}}★", label: "Calificación"        },
    ],
  },

  // Catálogo de productos
  catalog: [
    {
      id: 1,
      name: "{{Ramo Clásico de Rosas}}",
      category: "Rosas",
      occasion: "Amor & Romance",
      description: "{{Ramo de {{12}} rosas rojas de tallo largo con follaje y papel kraft artesanal. Presentación elegante con listón de seda.}}",
      price: "${{650}}",
      priceNote: "Precio por pieza",
      image: "https://images.unsplash.com/photo-1487530811015-780843ec12b8?w=600&q=80",
      popular: true,
      available: true,
    },
    {
      id: 2,
      name: "{{Arreglo Primaveral}}",
      category: "Mix",
      occasion: "Cumpleaños",
      description: "{{Combinación de flores de temporada en tonos pastel: peonías, ranúnculos y hortensias. Presentado en base de cerámica blanca.}}",
      price: "${{850}}",
      priceNote: "Precio por pieza",
      image: "https://images.unsplash.com/photo-1490750967868-88df5691cc3a?w=600&q=80",
      popular: true,
      available: true,
    },
    {
      id: 3,
      name: "{{Caja de Flores Luxe}}",
      category: "Cajas",
      occasion: "Aniversario",
      description: "{{Caja negra con tapa de {{20}} rosas de jardín en tonos terracota y blanco. Incluye tarjeta personalizada y perfume de flores.}}",
      price: "${{1,200}}",
      priceNote: "Precio por pieza",
      image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80",
      popular: false,
      available: true,
    },
    {
      id: 4,
      name: "{{Centro de Mesa}}",
      category: "Eventos",
      occasion: "Bodas & Eventos",
      description: "{{Centro de mesa con flores de temporada en base de cristal. Diseño personalizable por altura, paleta y estilo del evento.}}",
      price: "Desde ${{800}}",
      priceNote: "Precio por pieza",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
      popular: false,
      available: true,
    },
    {
      id: 5,
      name: "{{Ramo de Novia}}",
      category: "Bodas",
      occasion: "Bodas & Eventos",
      description: "{{Ramo nupcial de flores frescas. Diseño exclusivo en consulta con la novia. Incluye prueba de flores y entrega el día del evento.}}",
      price: "Desde ${{1,500}}",
      priceNote: "Consultar disponibilidad",
      image: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=600&q=80",
      popular: false,
      available: true,
    },
    {
      id: 6,
      name: "{{Planta Suculenta}}",
      category: "Plantas",
      occasion: "Regalo",
      description: "{{Arreglo de suculentas variadas en maceta artesanal de barro. Bajo mantenimiento, perfecta como regalo duradero.}}",
      price: "${{380}}",
      priceNote: "Precio por pieza",
      image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=600&q=80",
      popular: false,
      available: true,
    },
  ],

  // Ocasiones — para filtrar el catálogo
  occasions: [
    { id: 1, label: "Todas",          icon: "🌸" },
    { id: 2, label: "Amor & Romance", icon: "🌹" },
    { id: 3, label: "Cumpleaños",     icon: "🎂" },
    { id: 4, label: "Aniversario",    icon: "💍" },
    { id: 5, label: "Bodas & Eventos",icon: "🕊️" },
    { id: 6, label: "Regalo",         icon: "🎁" },
  ],

  // Galería de trabajos
  gallery: {
    sectionTitle: "Nuestra Galería",
    sectionSubtitle: "{{Cada arreglo cuenta una historia. Aquí algunas de las nuestras.}}",
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1487530811015-780843ec12b8?w=600&q=80", alt: "Ramo de rosas rojas" },
      { id: 2, url: "https://images.unsplash.com/photo-1490750967868-88df5691cc3a?w=600&q=80", alt: "Arreglo primaveral" },
      { id: 3, url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80", alt: "Centro de mesa" },
      { id: 4, url: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80", alt: "Caja de flores" },
      { id: 5, url: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=600&q=80", alt: "Ramo de novia" },
      { id: 6, url: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80", alt: "Arreglo de peonías" },
      { id: 7, url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80", alt: "Flores silvestres" },
      { id: 8, url: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=600&q=80", alt: "Suculentas en maceta" },
    ],
  },

  // Testimonios
  testimonials: [
    {
      id: 1,
      name: "{{Sofía R.}}",
      role: "Cliente frecuente",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      text: "{{Las flores llegaron perfectas y el empaque era precioso. Mi mamá lloró de emoción. Sin duda el mejor regalo que he dado.}}",
      occasion: "Día de las Madres",
    },
    {
      id: 2,
      name: "{{Daniela y Carlos}}",
      role: "Clientes de boda",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      text: "{{El ramo de novia fue exactamente lo que soñé. Me escucharon, propusieron ideas hermosas y el resultado superó todo. ¡Gracias!}}",
      occasion: "Boda",
    },
    {
      id: 3,
      name: "{{Mariana T.}}",
      role: "Cliente de eventos",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&q=80",
      text: "{{Hicieron todos los centros de mesa para mi cumpleaños. Cada mesa era diferente y hermosa. Todos mis invitados preguntaron de dónde eran.}}",
      occasion: "Evento privado",
    },
  ],

  // Por qué elegirnos
  whyUs: [
    { icon: "🌿", title: "Flores de Temporada",   desc: "{{Trabajamos con flores frescas de temporada para garantizar calidad, durabilidad y el mejor precio.}}" },
    { icon: "🎨", title: "Diseño Personalizado",  desc: "{{Cada arreglo es único. Te asesoramos para crear exactamente lo que imaginas, con tu estilo y presupuesto.}}" },
    { icon: "🚚", title: "Entrega el Mismo Día",  desc: "{{Pedidos antes de las 2pm tienen entrega garantizada el mismo día en toda la ciudad y área metropolitana.}}" },
    { icon: "💚", title: "Compromiso Ecológico",  desc: "{{Usamos empaques reciclables, flores de cultivos responsables y reducimos el desperdicio floral al mínimo.}}" },
  ],

  // Pedido / contacto
  order: {
    headline:        "{{Haz tu Pedido}}",
    subheadline:     "{{Cuéntanos la ocasión, tus colores favoritos y tu presupuesto. Nosotros hacemos el resto.}}",
    whatsappMessage: "Hola, me gustaría hacer un pedido de flores. ¿Me pueden ayudar?",
    cta:             "Pedir por WhatsApp",
    note:            "{{Respondemos en menos de 15 minutos. Pedidos con 24h de anticipación para diseños personalizados.}}",
  },

  nav: {
    links: [
      { label: "Inicio",    href: "/"          },
      { label: "Catálogo",  href: "/catalogo"  },
      { label: "Galería",   href: "/galeria"   },
      { label: "Pedidos",   href: "/pedidos"   },
    ],
    ctaText: "Hacer Pedido",
  },

  footer: {
    tagline:   "{{Flores para cada momento que importa.}}",
    copyright: `© ${new Date().getFullYear()} {{Nombre de la Floristería}}. Todos los derechos reservados.`,
    credit:    "Diseñado por AlphaDev Studios",
    creditUrl: "https://alphadevstudios.com",
  },
}

export default content
