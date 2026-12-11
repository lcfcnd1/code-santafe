/** Convierte la URL original de Google Sites en path del sitio nuevo (sin dominio). */
export function googleUrlToPath(url: string): string {
  const base = "https://sites.google.com/site/obscode/";
  if (!url.startsWith(base)) return "/";
  let slug = url.slice(base.length).replace(/\/$/, "");
  if (slug === "home" || slug === "") return "/";
  if (slug.startsWith("home/")) slug = slug.slice("home/".length);
  return `/${slug}`;
}

/** Slug de archivo para getStaticPaths (sin barra inicial). */
export function pathToFileSlug(path: string): string {
  if (path === "/") return "home";
  return path.replace(/^\//, "");
}

/** Títulos editorializados para páginas sin título en el sitio viejo. */
export const RENAMED_PAGES: Record<string, string> = {
  "untitled-page_1": "XXI Congreso LIADA 2026 en imágenes",
  "untitled-page": "Inscripción de expositores (formulario)",
  "untitled-page_3": "Noche de Observación Lunar 2022 — datos",
};

/** Páginas vacías: no generar ruta propia; listadas en el reporte final. */
export const EXCLUDED_EMPTY_SLUGS = new Set([
  "untitled-page_2",
  "prof-victorio-capolongo",
  "museo-del-aire-y-del-espacio",
  "publicaciones-del-desarrollo-de-las-obras",
  "visitantes-y-homenajes",
  "equinoccio-de-primavera-2025",
]);