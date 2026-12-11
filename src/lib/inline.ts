import { sanitizeContentHref, isExternalHref } from "./links";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Markdown inline del inventario: enlaces, negrita y cursiva. */
export function renderInline(raw: string): string {
  let s = escapeHtml(raw);

  // [texto](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, url: string) => {
    const href = sanitizeContentHref(url.trim());
    if (!href) return renderInlineNoLinks(label);
    const ext = isExternalHref(href);
    const rel = ext ? ' rel="noopener noreferrer"' : "";
    const target = ext ? ' target="_blank"' : "";
    return `<a href="${escapeHtml(href)}"${target}${rel}>${renderInlineNoLinks(label)}</a>`;
  });

  return renderInlineNoLinks(s);
}

function renderInlineNoLinks(s: string): string {
  // ***triple***
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
  return s;
}