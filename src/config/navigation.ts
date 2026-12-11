/**
 * Navegación nueva del sitio. Cada ítem usa el slug del path (`/slug` o `/` para home).
 * Ver docs/PLAN-NAVEGACION.md para el mapeo completo y páginas excluidas.
 */
export type NavItem = {
  label: string;
  href: string;
  highlight?: boolean;
};

export type NavSection = {
  id: string;
  label: string;
  items: NavItem[];
};

export const mainNav: NavSection[] = [
  {
    id: "visita",
    label: "Visitá el CODE",
    items: [
      { label: "Inicio", href: "/" },
      { label: "Horarios y precios", href: "/horarios-de-atención" },
      { label: "Público en general", href: "/público-en-general" },
      { label: "Predio del CODE", href: "/predio-del-code" },
      { label: "Planetario GOTO EX-3", href: "/planetario-goto-ex-3-oscar-alfredo-turone" },
      { label: "Cartelera del planetario", href: "/cartelera-del-planetario", highlight: true },
      { label: "Museos", href: "/museos" },
      { label: "Museo del Aire y del Espacio", href: "/museo-del-aire-y-del-espacio-code" },
      { label: "Turnos escuelas (FIQ)", href: "/escuelas-facultades-institutos-educativos" },
      { label: "Turnos escuelas", href: "/escuelas-turnos" },
      { label: "Grupos y turistas", href: "/grupos-escuelas-turistas" },
      { label: "Pedido de turnos", href: "/pedido-de-turnos-visitas" },
      { label: "Solicitud turno observatorio", href: "/grupos-solicitud-de-turno-visita-al-observatorio" },
      { label: "CODE móvil", href: "/observatorio-astronómico-móvil" },
      { label: "CODEtienda", href: "/codetienda-codestore" },
      { label: "Vistas desde el espacio", href: "/vistas-del-code-desde-el-espacio" },
    ],
  },
  {
    id: "institucion",
    label: "Institución",
    items: [
      { label: "Documentos institucionales", href: "/institucionales" },
      { label: "Historia del CODE", href: "/historia-del-code" },
      { label: "Acta de constitución", href: "/acta-de-constitución-del-code" },
      { label: "Miembros activos", href: "/miembros-activos-del-code" },
      { label: "Listado de miembros", href: "/listado-de-miembros-activos-del-code" },
      { label: "Hazte socio", href: "/hazte-miembro-del-code", highlight: true },
      { label: "Solicitud de socio", href: "/solicitud-de-socio-y-formas-de-pago" },
      { label: "Campaña de socios 2022/23", href: "/campaña-de-socios-code-202223" },
      { label: "Donaciones", href: "/donaciones" },
      { label: "Declaratorias", href: "/declaratorias" },
      { label: "60° aniversario", href: "/declaratorias-60-aniversario-del-code" },
      { label: "Planetario (declaratorias)", href: "/declaratorias-de-interés-del-futuro-planetario-del-code" },
      { label: "Diploma de honor", href: "/diploma-de-honor-para-el-code" },
      { label: "Certificados AFIP", href: "/certificados-de-existencia-y-de-subsistencia-del-code" },
      { label: "Inscripción AFIP", href: "/inscripción-afip-del-code" },
      { label: "Memoria 2025", href: "/memoria-code-2025" },
      { label: "Prof. Jorge Coghlan", href: "/prof-jorge-coghlan" },
      { label: "In memoriam V. Capolongo", href: "/in-memorian-prof-victorio-capolongo" },
      { label: "Placa de fundación", href: "/placa-de-la-fundación-del-observatorio-astronómico-code" },
      { label: "Enlaces de interés", href: "/enlaces-de-interés-general" },
      { label: "Logo para descargar", href: "/logo-code-en-png-para-descargar" },
    ],
  },
  {
    id: "actividades",
    label: "Actividades y cursos",
    items: [
      { label: "Actividades", href: "/actividades" },
      { label: "Fin de semana", href: "/actividades-del-fin-de-semana" },
      { label: "Cursos y talleres", href: "/cursos-talleres" },
      { label: "Curso verano FIQ-CODE", href: "/curso-intensivo-de-verano-fiq-code" },
      { label: "Astronomía elemental (NGs)", href: "/nueva-generación-de-astrónomos-cursos-de-astronomía-elemental" },
      { label: "Materia electiva FIQ/UNL", href: "/materia-electiva-astronomía-básica-y-ciencia-espacial-fiqunl" },
      { label: "Aula de astronomía", href: "/aula-de-astronomía-code" },
      { label: "Pro-Am CODE", href: "/pro-am-code-profesional-amateur" },
      { label: "Programa de radio", href: "/programa-de-radio" },
      { label: "ExpoCODE 2026", href: "/expocode-2026" },
      { label: "Noche de los Museos 2024", href: "/la-noche-de-los-museos-2024" },
      { label: "Semana Mundial del Espacio (Rafaela)", href: "/semana-mundial-del-espacio-en-rafaela" },
      { label: "FIQ y NGs marzo 2022", href: "/fiq-y-ngs-marzo-2022" },
      { label: "Fulldome y educación", href: "/fulldome-y-educación-un-formato-con-un-alto-potencial-pedagógico" },
      { label: "Presentación planetario Full Dome", href: "/presentación-del-planetario-full-dome-code-22-de-agosto-de-2023" },
    ],
  },
  {
    id: "noticias",
    label: "Noticias y cielo",
    items: [
      { label: "Noticias del UniVerso", href: "/noticias-del-universo" },
      { label: "Afelio y perihelio", href: "/afelio-y-perihelio" },
      { label: "Equinoccio primavera 2026", href: "/equinoccio-de-primavera-2026" },
      { label: "Solsticio invierno 2026", href: "/solsticio-de-invierno-o-de-junio-2026" },
      { label: "Solsticio verano 2026", href: "/solsticio-de-verano-2026" },
      { label: "Solsticio verano 2018", href: "/solsticio-de-verano-2018" },
      { label: "Amaneceres y atardeceres", href: "/amaneceres-y-atardeceres-desde-el-code" },
      { label: "Cometa 2023 A3", href: "/cometa-2023-a3" },
      { label: "Cometa Leonard", href: "/el-cometa-leonard-desde-el-code" },
      { label: "Conjunción Venus-Júpiter 2023", href: "/conjunción-venus-júpiter-de-marzo-2023" },
      { label: "Super Luna", href: "/la-super-luna-desde-el-code" },
      { label: "¿Por qué no se alinean los planetas?", href: "/porqué-los-planetas-no-se-alinean" },
      { label: "Órbita terrestre / Kepler", href: "/la-órbita-de-la-tierra-leyes-de-kepler" },
      { label: "Eclipses y fenómenos (archivo)", href: "/eclipse-total-de-luna-2022" },
    ],
  },
  {
    id: "galerias",
    label: "Galerías y patrimonio",
    items: [
      { label: "Imágenes del CODE", href: "/imágenes-del-code" },
      { label: "Astrofotografía CODE", href: "/astrofotografía-code" },
      { label: "Visitantes en el CODE", href: "/visitantes-en-el-code" },
      { label: "Instrumentos astronómicos", href: "/instrumentos-astronómicos-en-el-code" },
      { label: "Telescopio Cooke 1912", href: "/telescopio-cooke-and-sons-de-1912" },
      { label: "Telescopio Olimpio Chiarelli", href: "/el-gran-telescopio-de-olimpio-chiarelli" },
      { label: "Sección modelismo", href: "/sección-modelismo" },
      { label: "Planetarios (historia)", href: "/planetarios-el-primero-y-el-último-en-un-siglo" },
      { label: "Ampliación ExpoEspacio", href: "/ampliación-de-la-expoespacio" },
      { label: "Reloj de sol Gnomon", href: "/reloj-de-sol-gnomon-en-sarmiento" },
      { label: "Estrella SAO Coghlan", href: "/estrella-sao-230992-coghlan" },
      { label: "Repercusiones en los medios", href: "/repercusiones-en-los-medios" },
    ],
  },
  {
    id: "liada",
    label: "LIADA",
    items: [
      { label: "Congreso LIADA 2026", href: "/congreso-liada-2026", highlight: true },
      { label: "Disertantes 2026", href: "/disertantes-del-congreso-liada-2026" },
      { label: "Congreso en imágenes", href: "/untitled-page_1" },
      { label: "Meteorítica CODE-LIADA", href: "/sección-meteorítica-code-liada" },
      { label: "Inscripción expositores", href: "/untitled-page" },
    ],
  },
  {
    id: "contacto",
    label: "Contacto",
    items: [
      { label: "Contacto y ubicación", href: "/#contacto" },
      { label: "Archivo completo", href: "/archivo" },
    ],
  },
];

/** Índice plano para pie de página / mapa del sitio (generación posterior). */
export function flattenNav(): NavItem[] {
  const seen = new Set<string>();
  const out: NavItem[] = [];
  for (const section of mainNav) {
    for (const item of section.items) {
      if (seen.has(item.href)) continue;
      seen.add(item.href);
      out.push(item);
    }
  }
  return out;
}