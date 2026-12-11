import fs from "node:fs";
import path from "node:path";

export type RawBlock = {
  type: string;
  text?: string;
  level?: number;
  file?: string;
  link?: string | null;
  alt?: string;
  align?: string;
  ordered?: boolean;
  items?: string[];
  kind?: string;
  count?: number;
  index?: number;
  section?: number;
};

export type ContentBlock = RawBlock;

export type ColumnLayout = {
  type: "columns";
  columns: ContentNode[][];
};

export type LeafBlock = {
  type: "block";
  block: ContentBlock;
};

export type ContentNode = ColumnLayout | LeafBlock;

const imagesDir = path.join(process.cwd(), "public/images");
let cachedFileList: Set<string> | null = null;

function imageFiles(): Set<string> {
  if (!cachedFileList) {
    cachedFileList = new Set(fs.readdirSync(imagesDir));
  }
  return cachedFileList;
}

export function invalidateImageCache(): void {
  cachedFileList = null;
}

export function imageSrc(file?: string): string | null {
  if (!file) return null;
  const name = file.replace(/^images\//, "");
  return `/images/${name}`;
}

export function imageExists(file?: string): boolean {
  if (!file) return false;
  const name = file.replace(/^images\//, "");
  return imageFiles().has(name);
}

const SKIP_TYPES = new Set([
  "background",
  "column_start",
  "column_end",
  "columns_end",
]);

/** Agrupa columnas y descarta fondos decorativos. */
export function normalizeBlocks(blocks: ContentBlock[]): ContentNode[] {
  const out: ContentNode[] = [];
  let i = 0;

  while (i < blocks.length) {
    const b = blocks[i];
    if (b.type === "columns_start") {
      const columns: ContentBlock[][] = [];
      i++;
      let current: ContentBlock[] = [];
      while (i < blocks.length && blocks[i].type !== "columns_end") {
        const cur = blocks[i];
        if (cur.type === "column_start") {
          if (current.length) columns.push(current);
          current = [];
          i++;
          continue;
        }
        if (cur.type === "column_end") {
          if (current.length) columns.push(current);
          current = [];
          i++;
          continue;
        }
        if (!SKIP_TYPES.has(cur.type)) current.push(cur);
        i++;
      }
      if (current.length) columns.push(current);
      i++;
      out.push({
        type: "columns",
        columns: columns.map((col) => normalizeBlocks(col)),
      });
      continue;
    }

    if (SKIP_TYPES.has(b.type)) {
      i++;
      continue;
    }

    out.push({ type: "block", block: b });
    i++;
  }

  return out;
}

/** Páginas con muchas fotos → lightbox por defecto. */
export function isGalleryHeavy(slug: string, imageCount: number): boolean {
  if (imageCount >= 6) return true;
  return /imagenes|imágenes|astrofoto|visitantes|expocode|untitled-page_1|galer/i.test(slug);
}

export function countImages(blocks: ContentBlock[]): number {
  return blocks.filter((b) => b.type === "image").length;
}