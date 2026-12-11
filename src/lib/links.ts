const OBS_CODE_PREFIXES = [
  "https://sites.google.com/site/obscode/",
  "http://sites.google.com/site/obscode/",
];

/** URLs internas del sitio viejo que devolvían 404 → página equivalente en el sitio nuevo. */
const LEGACY_REDIRECTS: Record<string, string> = {
  "planetario-code": "/planetario-goto-ex-3-oscar-alfredo-turone",
  "equinoccio-de-primavera-2019": "/equinoccio-de-primavera-2026",
};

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
    return LEGACY_REDIRECTS[slug] ?? `/${slug}`;
  }
  return normalized;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href) && !OBS_CODE_PREFIXES.some((p) => href.startsWith(p));
}

/** Enlaces a archivos de imagen en Google (sitio viejo); no deben usarse como href del sitio nuevo. */
export function isGoogleHostedAssetUrl(href: string): boolean {
  const h = href.trim();
  if (/googleusercontent\.com/i.test(h)) return true;
  if (/gstatic\.com/i.test(h)) return true;
  if (/sites\.google\.com/i.test(h) && /\.(jpe?g|png|gif|webp|svg|ico)(\?|$)/i.test(h)) return true;
  return false;
}

export function sanitizeContentHref(href: string): string | null {
  if (isGoogleHostedAssetUrl(href)) return null;
  return rewriteHref(href);
}