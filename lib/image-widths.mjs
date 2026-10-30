// Shared by the variant generator (scripts/build-image-variants.mjs) and the image loader,
// so the files on disk and the URLs the site asks for always agree.

/** Must match images.deviceSizes + images.imageSizes in next.config.ts. */
export const VARIANT_WIDTHS = [64, 128, 256, 384, 640, 828, 1080, 1440, 1920];

/** Widths generated for an image `own` pixels wide: every configured width below it, plus its own width. */
export function variantWidths(own) {
  return [...VARIANT_WIDTHS.filter((w) => w < own), own];
}

/** The generated width to serve when next/image asks for `wanted`. */
export function pickWidth(own, wanted) {
  return variantWidths(own).find((w) => w >= wanted) ?? own;
}
