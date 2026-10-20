"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IconQuote } from "@/components/ui/Icons";

export type Testimonial = { quote: string; name: string; image?: string; meta?: string };

/** Auto-advancing, pausable quote carousel on the brand's off-white. */
export default function Testimonials({
  title = "In their words",
  items,
  tone = "mist",
}: {
  title?: string;
  items: Testimonial[];
  tone?: "mist" | "earth" | "paper";
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  const dark = tone === "earth";
  const bg = dark ? "bg-earth text-white" : tone === "paper" ? "bg-paper" : "bg-mist";

  return (
    <section
      className={`${bg} section`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-x grid gap-8 md:grid-cols-12 md:gap-x-12 md:gap-y-10">
        <h2 className="h-xl uppercase md:col-span-5 md:row-start-1">{title}</h2>
        {/* All quotes share one grid cell, so the block is as tall as the longest one: no blank frame, no height jump. */}
        <div className="relative md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1" aria-live={paused ? "polite" : "off"}>
          <IconQuote className={`mb-6 ${dark ? "text-leaf" : "text-leaf-deep"}`} />
          <div className="grid">
            {items.map((t, k) => {
              const active = k === i;
              return (
                <motion.figure
                  key={k}
                  aria-hidden={!active}
                  initial={false}
                  animate={{ opacity: active ? 1 : 0, y: active ? 0 : 10 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`col-start-1 row-start-1 ${active ? "" : "pointer-events-none"}`}
                >
                  <blockquote className="text-[clamp(1.25rem,2.1vw,1.85rem)] leading-[1.4]">{t.quote}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    {t.image && (
                      <span className="relative h-14 w-14 overflow-hidden rounded-full">
                        <Image src={t.image} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                    )}
                    <span>
                      <span className="block uppercase tracking-[0.16em]">{t.name}</span>
                      {t.meta && <span className={`text-sm ${dark ? "text-white/70" : "text-earth/70"}`}>{t.meta}</span>}
                    </span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
        {n > 1 && (
          <div className="flex items-center gap-4 md:col-span-5 md:row-start-2 md:self-end">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setI((i - 1 + n) % n)}
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${dark ? "border-white/25 hover:bg-white hover:text-earth" : "border-earth/20 hover:bg-earth hover:text-white"}`}
            >
              <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none"><path d="M18 5H2m0 0 4-4M2 5l4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setI((i + 1) % n)}
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${dark ? "border-white/25 hover:bg-white hover:text-earth" : "border-earth/20 hover:bg-earth hover:text-white"}`}
            >
              <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none"><path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
            </button>
            <span className={`ml-2 text-sm tabular-nums ${dark ? "text-white/70" : "text-earth/70"}`}>
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
