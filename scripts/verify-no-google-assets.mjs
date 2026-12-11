import fs from "node:fs";
import path from "node:path";

const dist = path.join(import.meta.dirname, "..", "dist");
const ASSET_PATTERNS = [
  /googleusercontent\.com/i,
  /gstatic\.com/i,
  /lh3\.google/i,
  /(?:src|href)=["']https?:\/\/[^"']*sites\.google\.com[^"']*\.(?:jpe?g|png|gif|webp|svg|ico)/i,
  /url\(\s*["']?https?:\/\/[^)]*googleusercontent/i,
  /url\(\s*["']?https?:\/\/[^)]*sites\.google\.com[^)]*\.(?:jpe?g|png|gif|webp)/i,
];

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (/\.(html|css|js|svg)$/i.test(name)) out.push(p);
  }
  return out;
}

const hits = [];
for (const file of walk(dist)) {
  const text = fs.readFileSync(file, "utf8");
  for (const re of ASSET_PATTERNS) {
    if (re.test(text)) {
      hits.push({ file: path.relative(dist, file), pattern: re.source });
      break;
    }
  }
}

if (hits.length) {
  console.error("Referencias a assets de Google en dist/:");
  for (const h of hits) console.error(` - ${h.file} (${h.pattern})`);
  process.exit(1);
}

console.log("OK: 0 referencias a assets de Google en dist/ (html, css, js).");