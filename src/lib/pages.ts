import pagesData from "../data/pages.json";
import { googleUrlToPath, RENAMED_PAGES, EXCLUDED_EMPTY_SLUGS } from "./slugs";

export type ContentBlock = {
  type: string;
  text?: string;
  html?: string;
  images?: { file: string; alt?: string }[];
  links?: { href: string; label: string }[];
};

export type SitePage = {
  index: number;
  title: string;
  url: string;
  path: string;
  displayTitle: string;
  excluded: boolean;
  lastUpdated?: string;
  blocks?: ContentBlock[];
  images?: string[];
};

type PagesJson = {
  pages: Array<{
    index: number;
    title: string;
    url: string;
    last_updated?: string;
    blocks?: ContentBlock[];
  }>;
};

const raw = pagesData as PagesJson;

export function getAllPages(): SitePage[] {
  return raw.pages.map((p) => {
    const path = googleUrlToPath(p.url);
    const fileSlug = path === "/" ? "home" : path.replace(/^\//, "");
    const displayTitle =
      RENAMED_PAGES[fileSlug] ??
      (p.title === "Untitled page" ? RENAMED_PAGES[fileSlug] ?? p.title : p.title);
    return {
      index: p.index,
      title: p.title,
      url: p.url,
      path,
      displayTitle,
      excluded: EXCLUDED_EMPTY_SLUGS.has(fileSlug),
      lastUpdated: p.last_updated,
      blocks: p.blocks,
    };
  });
}

export function getPageByPath(path: string): SitePage | undefined {
  const normalized = path === "/" || path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
  return getAllPages().find((p) => p.path === normalized);
}