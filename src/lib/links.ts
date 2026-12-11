const OBS_CODE_PREFIXES = [
  "https://sites.google.com/site/obscode/",
  "http://sites.google.com/site/obscode/",
];

/** Enlaces internos del sitio ObsCODE → rutas locales; externos sin cambios. */
export function rewriteHref(href: string): string {
  const normalized = href.trim();
  for (const prefix of OBS_CODE_PREFIXES) {
    if (!normalized.startsWith(prefix)) continue;
    let slug = normalized.slice(prefix.length).split("?")[0].split("#")[0];
    slug = slug.replace(/\/$/, "");
    try {
      slug = decodeURIComponent(slug);
    } catch {
      /* mantener slug */
    }
    if (slug === "home" || slug === "") return "/";
    if (slug.startsWith("home/")) slug = slug.slice("home/".length);
    return `/${slug}`;
  }
  return normalized;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href) && !OBS_CODE_PREFIXES.some((p) => href.startsWith(p));
}