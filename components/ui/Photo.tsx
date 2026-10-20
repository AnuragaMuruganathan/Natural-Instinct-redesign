import Image from "next/image";

/** Cover-fit image filling its (relatively positioned) parent. */
export default function Photo({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  position,
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
