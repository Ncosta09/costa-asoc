// Área de cobertura (no cartera de clientes). Las 3 destacadas vienen del brief
// (zonas premium objetivo). El resto son barrios de CABA como área de servicio.
// TODO Gabriel: confirmar / ajustar el listado de zonas que efectivamente cubren.
export const featuredZones = ["Recoleta", "Belgrano", "Puerto Madero"] as const;

export const coverageZones = [
  "Recoleta",
  "Belgrano",
  "Puerto Madero",
  "Palermo",
  "Núñez",
  "Caballito",
  "Microcentro",
  "Barrio Norte",
  "Villa Devoto",
  "Villa del Parque",
  "Monte Castro",
  "Villa Pueyrredón",
  "Colegiales",
  "Villa Urquiza",
] as const;

// Landings por barrio ya publicadas: el chip del barrio se vuelve link.
// Al publicar una landing nueva, agregar acá su ruta (y nada más: el componente la levanta).
export const zoneHrefs: Partial<Record<(typeof coverageZones)[number], string>> = {
  "Villa Devoto": "/administracion-de-consorcios-villa-devoto",
  "Villa del Parque": "/administracion-de-consorcios-villa-del-parque",
  "Monte Castro": "/administracion-de-consorcios-monte-castro",
  "Villa Pueyrredón": "/administracion-de-consorcios-villa-pueyrredon",
  Caballito: "/administracion-de-consorcios-caballito",
  Belgrano: "/administracion-de-consorcios-belgrano",
  Palermo: "/administracion-de-consorcios-palermo",
  Recoleta: "/administracion-de-consorcios-recoleta",
  "Villa Urquiza": "/administracion-de-consorcios-villa-urquiza",
  "Núñez": "/administracion-de-consorcios-nunez",
  Colegiales: "/administracion-de-consorcios-colegiales",
  "Puerto Madero": "/administracion-de-consorcios-puerto-madero",
  Microcentro: "/administracion-de-consorcios-microcentro",
};
