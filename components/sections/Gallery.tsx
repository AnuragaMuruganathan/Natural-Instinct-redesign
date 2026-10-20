"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

/**
 * Tight mosaic: the first image spans 2×2 and trailing tiles widen as needed, so rows always fill.
 * Click to open a keyboard-navigable lightbox.
 */
export default function Gallery({
  title,
  images: all,
  tone = "paper",
  exclude,
}: {
  title?: string;
  images: { src: string; alt?: string }[];
  tone?: "paper" | "mist" | "earth";
  /** Image srcs to leave out (e.g. ones already shown elsewhere on the page). Duplicates are always dropped. */
  exclude?: string[];
}) {
  const images = all.filter((im, i) => !exclude?.includes(im.src) && all.findIndex((o) => o.src === im.src) === i);
  const [idx, setIdx] = useState<number | null>(null);
  const n = images.length;
  const close = useCallback(() => setIdx(null), []);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setIdx((v) => (v === null ? v : (v + 1) % n));
      if (e.key === "ArrowLeft") setIdx((v) => (v === null ? v : (v - 1 + n) % n));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, n, close]);

  const bg = tone === "mist" ? "bg-mist" : tone === "earth" ? "bg-earth text-white" : "bg-paper";

  return (
    <section className={`${bg} section`}>
      <div className="container-x">
        {title && <h2 className="h-xl mb-8 uppercase md:mb-10">{title}</h2>}
        <Stagger className="grid grid-flow-row-dense auto-rows-[160px] grid-cols-2 gap-2 sm:auto-rows-[200px] md:grid-cols-4 md:gap-3 lg:auto-rows-[220px]" gap={0.05}>
          {images.map((im, i) => {
            const first = i === 0;
            // Desktop: the 2×2 lead fills 4 cells; widen just enough trailing tiles that the total is a multiple of 4.
            const wideDesktop = !first && i >= n - (4 - ((n - 1) % 4)) % 4;
            const wideMobile = first || (i === n - 1 && i > 0 && n % 2 === 0);
            // Request roughly the rendered width: 2-col grid on phones, 4-col from md.
            const sizes = `(min-width:768px) ${first || wideDesktop ? "50vw" : "25vw"}, ${wideMobile ? "100vw" : "50vw"}`;
            return (
              <StaggerItem
                key={im.src}
                className={`${first ? "col-span-2 row-span-2" : wideDesktop ? "md:col-span-2" : ""} ${
                  wideMobile && !first ? "max-md:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIdx(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-sm bg-earth/10"
                  aria-label={`Open image ${i + 1} of ${n}`}
                >
                  <Image
                    src={im.src}
                    alt={im.alt ?? ""}
                    fill
                    sizes={sizes}
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
                  />
                </button>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <AnimatePresence>
        {idx !== null && (
          <motion.div
            data-dark
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-earth/95 p-4 md:p-10"
            onClick={close}
          >
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative h-full w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[idx].src} alt={images[idx].alt ?? ""} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20">
              ×
            </button>
            {n > 1 && (
              <>
                <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + n) % n); }} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  ‹
                </button>
                <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % n); }} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                  ›
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
