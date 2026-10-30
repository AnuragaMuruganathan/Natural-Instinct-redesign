// Pre-generates responsive WebP copies of every site image, so next/image can serve them
// through a static custom loader (lib/image-loader.ts) instead of Vercel Image Optimization.
//
// Output: public/img/<width>/<path under public/images>.webp
// Widths: the configured srcset widths below each image's own width, plus the image's own
// width (from lib/image-sizes.json), so no variant is ever upscaled or duplicated.
// Source: the full-quality original from natural-instinct-image-originals/ when present,
// otherwise the copy in public/images.
// Existing outputs that are newer than their source are skipped, so re-runs are incremental.
// On CI/Vercel (fresh checkout, so file times mean nothing) any existing output is kept and only
// missing variants are made, so the build never serves a srcset entry that doesn't exist.
// Usage: node scripts/build-image-variants.mjs [--force]
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { VARIANT_WIDTHS, variantWidths } from "../lib/image-widths.mjs";

const ROOT = path.resolve("public/images");
const ORIGINALS = path.resolve("natural-instinct-image-originals/images");
const OUT = path.resolve("public/img");
const SIZES = JSON.parse(await fs.readFile(path.resolve("lib/image-sizes.json"), "utf8"));
const FORCE = process.argv.includes("--force");
const CI = !!(process.env.CI || process.env.VERCEL);
const SKIP = new Set([".gif", ".svg"]);

sharp.concurrency(1);
sharp.cache(false);

async function exists(p) {
  try {
    return await fs.stat(p);
  } catch {
    return null;
  }
}

let made = 0, kept = 0, bytes = 0;
const removed = [];

for (const [src, [w0]] of Object.entries(SIZES)) {
  const rel = src.replace(/^\/images\//, "");
  if (SKIP.has(path.extname(rel).toLowerCase())) continue;
  const fromPublic = path.join(ROOT, rel);
  const fromOriginal = path.join(ORIGINALS, rel);
  const source = (await exists(fromOriginal)) ? fromOriginal : fromPublic;
  const srcStat = await exists(source);
  if (!srcStat) continue;
  let input = null; // read only if a variant actually needs writing

  for (const w of variantWidths(w0)) {
    const dest = path.join(OUT, String(w), rel.replace(/\.[^.]+$/, ".webp"));
    const st = await exists(dest);
    if (!FORCE && st && (CI || st.mtimeMs >= srcStat.mtimeMs)) {
      kept++;
      bytes += st.size;
      continue;
    }
    input ??= await fs.readFile(source);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    const buf = await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74, effort: 5, smartSubsample: true }).toBuffer();
    await fs.writeFile(dest, buf);
    made++;
    bytes += buf.length;
  }
}

// Drop variants whose source image no longer exists or whose width is no longer used.
async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  return (await Promise.all(entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])))).flat();
}
for (const f of await walk(OUT)) {
  const [w, ...restParts] = path.relative(OUT, f).split(path.sep);
  const rest = restParts.join("/").replace(/\.webp$/, "");
  const match = Object.keys(SIZES).find((k) => k.replace(/^\/images\//, "").replace(/\.[^.]+$/, "") === rest);
  if (!match || !variantWidths(SIZES[match][0]).includes(Number(w))) {
    await fs.rm(f);
    removed.push(f);
  }
}

console.log(`variants: ${made} written, ${kept} up to date, ${removed.length} removed · ${(bytes / 1048576).toFixed(1)} MB total`);
console.log(`widths: ${VARIANT_WIDTHS.join(", ")} (+ each image's own width)`);
