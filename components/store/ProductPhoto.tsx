import Image from "next/image";
import type { ProductImage } from "@/content/products";

/** Fills its (relative) parent. Cover artwork is letterboxed on sand so its text is never cropped. */
export default function ProductPhoto({
  image,
  sizes,
  priority = false,
  className = "",
  alt,
}: {
  image: ProductImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Override (e.g. "" when the image is decorative next to the product name). */
  alt?: string;
}) {
  const contain = image.fit === "contain";
  return (
    <Image
      src={image.src}
      alt={alt ?? image.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`${contain ? "object-contain p-[8%]" : "object-cover"} ${className}`}
    />
  );
}
