import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "src/data/pages.json"), "utf8"));
const files = new Set(
  fs.readdirSync(path.join(root, "public/images")).filter((f) => f !== "index.json"),
);

const missing = new Set();
for (const page of data.pages) {
  for (const block of page.blocks ?? []) {
    if (block.type !== "image" || !block.file) continue;
    const name = block.file.replace(/^images\//, "");
    if (!files.has(name)) missing.add(name);
  }
}

if (missing.size) {
  console.error(`Faltan ${missing.size} imágenes referenciadas en pages.json:`);
  for (const m of [...missing].sort()) console.error(" -", m);
  process.exit(1);
}

console.log(`OK: ${files.size} archivos en public/images; ${data.pages.length} páginas; 0 referencias faltantes.`);