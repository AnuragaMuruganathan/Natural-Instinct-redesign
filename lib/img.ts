import sizes from "./image-sizes.json";

const table = sizes as Record<string, number[]>;

/** Intrinsic size of a downloaded original asset (falls back to 4:3). */
export function dims(src: string): { width: number; height: number } {
  const s = table[src];
  return s ? { width: s[0], height: s[1] } : { width: 1200, height: 900 };
}

/** Map an original wp-content/uploads URL to the local copy in /public/images. */
export function local(url: string): string {
  const m = url.match(/wp-content\/uploads\/(.+)$/);
  return m ? `/images/${m[1]}` : url;
}
