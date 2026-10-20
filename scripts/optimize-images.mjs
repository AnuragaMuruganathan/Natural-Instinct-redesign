// Recompresses everything in public/images in place (same paths, so no code changes needed)
// and rewrites lib/image-sizes.json with the new intrinsic sizes.
// JPEG: max 2000px on the long edge, mozjpeg q80 progressive.
// PNG:  max 1200px (2400px for wide logos), palette-quantised; kept as PNG to preserve transparency.
// A file is only overwritten when the result is smaller.
// Usage: node scripts/optimize-images.mjs
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/images");
const SIZES = path.resolve("lib/image-sizes.json");

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])));
  return nested.flat();
}

async function optimize(file) {
  const ext = path.extname(file).toLowerCase();
  const before = (await fs.stat(file)).size;
  const input = await fs.readFile(file);
  const meta = await sharp(input).metadata();
  let out;
  if (ext === ".jpg" || ext === ".jpeg") {
    out = await sharp(input).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true, progressive: true }).toBuffer();
  } else if (ext === ".png") {
    const max = meta.width / meta.height > 2 ? 2400 : 1200;
    out = await sharp(input).resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
      .png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toBuffer();
  }
  if (out && out.length < before) await fs.writeFile(file, out);
  const final = await sharp(file).metadata();
  return { file, before, after: (await fs.stat(file)).size, width: final.width, height: final.height };
}

const files = (await walk(ROOT)).filter((f) => /\.(jpe?g|png|gif|webp)$/i.test(f));
const sizes = {};
let before = 0, after = 0;
for (let i = 0; i < files.length; i += 6) {
  for (const r of await Promise.all(files.slice(i, i + 6).map(optimize))) {
    before += r.before; after += r.after;
    sizes["/images/" + path.relative(ROOT, r.file).split(path.sep).join("/")] = [r.width, r.height];
  }
}
const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(SIZES, JSON.stringify(sorted, null, 0).replace(/\],/g, "],\n") + "\n");
console.log(`${files.length} images: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
