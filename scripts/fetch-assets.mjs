// Downloads original site images (list in a text file) into public/images, preserving uploads/YYYY/MM paths.
// Usage: node scripts/fetch-assets.mjs <urls.txt>
import fs from "node:fs/promises";
import path from "node:path";

const list = (await fs.readFile(process.argv[2], "utf8")).split(/\r?\n/).filter(Boolean);
const OUT = path.resolve("public/images");
let ok = 0, fail = 0;

async function get(url) {
  const rel = decodeURIComponent(url.split("/wp-content/uploads/")[1]);
  const dest = path.join(OUT, rel);
  try { await fs.access(dest); ok++; return; } catch {}
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) { fail++; console.log("FAIL", res.status, url); return; }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
  ok++;
}

for (let i = 0; i < list.length; i += 8) await Promise.all(list.slice(i, i + 8).map(get));
console.log(`done: ${ok} ok, ${fail} failed`);
