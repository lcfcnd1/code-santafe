/** Metadatos del sitio y contacto (desde inventario content.md). */
export const site = {
  name: "Complejo Astronómico CODE",
  shortName: "CODE",
  tagline: "Planetario, observatorio y museos — Santa Fe, Argentina",
  description:
    "Asociación civil desde 1962. Visitá el planetario, los museos y el observatorio en la Costanera Oeste de Santa Fe.",
  locale: "es-AR",
  foundingYear: 1962,
  address: {
    street: "Av. Almirante Guillermo Brown 4998",
    area: "Costanera Oeste",
    city: "Santa Fe",
    postalCode: "3000",
    country: "Argentina",
  },
  mapsUrl: "https://maps.app.goo.gl/ZFei9h2HrpkCrGx9A",
  phone: "342 5001236",
  phoneDisplay: "0342-15-5001236",
  whatsapp: "543425001236",
  emails: {
    general: "sede.social.code@gmail.com",
    reservas: "reservascode@gmail.com",
    movil: "reservascodemovil@gmail.com",
    institucional: "obscode@gmail.com",
  },
  social: {
    youtube: "https://www.youtube.com/channel/UCauCnZeL6PFU2e82L3gBifg",
  },
  schedule: {
    summary: "Abierto todos los días desde las 19 h",
    planetarium: ["19:30", "20:30", "21:30"],
  },
} as const;