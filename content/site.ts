export const site = {
  name: "Costa & Asociados",
  tagline: "Administración profesional de consorcios",
  legalName: "Costa & Asociados",
  description:
    "Estudio contable especializado en administración profesional de consorcios residenciales y corporativos en CABA. Gestión transparente y control financiero riguroso.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.costa-asoc.com.ar",
  locale: "es_AR",
  language: "es-AR",

  founded: 2009,
  // Derivado, no hardcodeado: decía "15" con founded 2009 y en 2026 ya eran 17.
  get yearsExperience() {
    return String(new Date().getFullYear() - this.founded);
  },

  // Rango de precios orientativo para el schema LocalBusiness (no se muestra en la UI).
  priceRange: "$$",

  // Titular del estudio — usado para el nodo Person (founder/author) en el schema.
  principal: {
    name: "Gabriel A. Costa",
    role: "Contador Público · Titular del estudio",
    credential: "Contador Público",
    // LinkedIn personal de Gabriel → va al sameAs del Person (no al de la organización).
    linkedin: "https://www.linkedin.com/in/gabriel-costa-9839771b8/",
  },

  // Perfiles y ficha externa de la ORGANIZACIÓN. Se inyectan en `sameAs` del schema y (si hay) en el footer.
  // (Instagram: no hay. LinkedIn de empresa: no hay; el personal de Gabriel va en principal.linkedin.)
  social: {
    // Ficha de Google Business Profile (categoría "Administrador de la propiedad", SAB).
    // Entra en sameAs y hasMap del schema y como link "Google" en el footer.
    googleBusiness: "https://www.google.com/maps?cid=13546307270591118236",
  },

  address: {
    street: "Campana 4710, Piso 6° \"B\"",
    city: "Ciudad Autónoma de Buenos Aires",
    region: "CABA",
    country: "AR",
    postalCode: "C1419FQD",
  },

  contact: {
    phone: "11 6381-5053",
    phoneHref: "tel:+5491163815053",
    email: "gcosta@costa-asoc.com.ar",
    emailHref: "mailto:gcosta@costa-asoc.com.ar",
    whatsapp: "11 6381-5053",
    whatsappHref: "https://wa.me/5491163815053",
    // Mensaje precargado que pide rol, unidades y barrio: Gabriel distingue de un vistazo
    // un consorcio de un proveedor (dic-2026: la mayoría de los WhatsApp eran proveedores).
    whatsappText: "Hola, soy propietario / del consejo de un consorcio de __ unidades en __ (barrio) y quiero una propuesta de administración.",
    // Canal aparte para proveedores, así no usan el WhatsApp comercial.
    suppliersNote: "¿Sos proveedor? Mandanos tu propuesta por mail a",
  },

  hours: {
    label: "Lunes a viernes, 8 a 18 hs",
    // Promesa de respuesta cumplible, atada al horario real. Reemplaza a
    // "respuesta inmediata" y "menos de 24 hs hábiles", que nadie confirmó.
    responseNote: "Respondemos de lunes a viernes, de 8 a 18 hs.",
    structured: "Mo-Fr 08:00-18:00",
  },

  // Coordenadas de Campana 4710, CABA (Villa Devoto)
  geo: {
    lat: -34.5893617,
    lng: -58.5077353,
  },

  registries: [
    // `url`: link a la ficha/padrón público del organismo para verificar la matrícula.
    // TODO(nico): completar con las URLs reales de verificación. Vacío = se muestra como texto, sin link.
    { label: "Matrícula RPA Nº 8192", short: "RPA 8192", full: "Registro Público de Administradores GCBA", url: "https://buenosaires.gob.ar/gcaba_historico/registro-publico-de-administradores-de-consorcios/buscador-de-administradores" },
    { label: "CAPHAI Nº 2903", short: "CAPHAI 2903", full: "Cámara Argentina de Propiedad Horizontal y Actividades Inmobiliarias", url: "https://caphai.com.ar/" },
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
] as const;
