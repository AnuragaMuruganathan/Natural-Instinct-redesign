"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import Photo from "@/components/ui/Photo";
import type { Card } from "./CardGrid";

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Desktop: the section pins (CSS position:sticky) and vertical scroll drives the strip sideways.
 * Touch / small screens / reduced motion: a native swipe row with scroll-snap.
 */
export default function RetreatScroller({ title, intro, cards }: { title: string; intro?: string; cards: Card[] }) {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(false);
  const [dist, setDist] = useState(0);
  const distMv = useMotionValue(0);

  // Pin only on wide screens with motion allowed.
  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const update = () => setPin(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Horizontal distance the strip travels = how much extra vertical scroll the section needs.
  useEffect(() => {
    if (!pin || !track.current) return;
    const el = track.current;
    const measure = () => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth);
      setDist(d);
      distMv.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pin, distMv]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distMv], ([p, d]: number[]) => -p * d);

  // Keyboard users: tabbing to an off-screen card scrolls the page so the card comes into view.
  const onFocusCard = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!pin || !wrap.current) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!card) return;
    const top = wrap.current.getBoundingClientRect().top + window.scrollY;
    const shift = Math.min(dist, Math.max(0, card.offsetLeft - 40));
    window.scrollTo({ top: top + shift });
  };

  return (
    <section
      ref={wrap}
      data-dark
      className="relative overflow-x-clip bg-earth text-white"
      style={pin ? { height: `calc(100svh + ${dist}px)` } : undefined}
    >
      <div className={pin ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden" : ""}>
        <div className="container-x flex flex-col gap-3 pt-14 md:flex-row md:items-end md:justify-between md:pt-16 lg:pt-24">
          <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
          {intro && <p className="max-w-md text-white/70">{intro}</p>}
        </div>
        <motion.div
          ref={track}
          style={{ x: pin ? x : 0 }}
          onFocus={onFocusCard}
          className={
            pin
              ? "flex w-max gap-4 px-10 pt-8"
              : "flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-14 pt-8 [scrollbar-width:none] md:gap-4 md:px-10 md:pb-16"
          }
        >
          {cards.map((c, i) => {
            const ext = /^https?:/.test(c.href);
            const cls =
              "group relative block h-[62svh] max-h-[560px] min-h-[420px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-sm sm:w-[46vw] lg:h-[60vh] lg:w-[min(30vw,460px)]";
            const inner = (
              <>
                <Photo src={c.image} alt="" sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 82vw" className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-earth/95 via-earth/40 to-transparent" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-earth/60 to-transparent" />
                <span className="absolute left-5 top-5 text-eyebrow tabular-nums tracking-[0.12em] text-white/90">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  {c.meta && (
                    <span className="mb-3 inline-block rounded-full bg-earth/80 px-2.5 py-1 text-eyebrow uppercase tracking-[0.16em] text-white">
                      {c.meta}
                    </span>
                  )}
                  <h3 className="text-[1.6rem] uppercase leading-[1.1]">{c.title}</h3>
                  {c.text && <p className="mt-3 line-clamp-3 text-[0.95rem] text-white/80">{c.text}</p>}
                  <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-white/40 px-5 text-eyebrow uppercase tracking-[0.18em] transition-colors group-hover:border-leaf group-hover:bg-leaf group-hover:text-earth">
                    Discover
                  </span>
                </div>
              </>
            );
            return ext ? (
              <a key={c.title} data-card href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={c.title} data-card href={c.href} className={cls}>
                {inner}
              </Link>
            );
          })}
          <div className={pin ? "w-[6vw] shrink-0" : "hidden"} aria-hidden />
        </motion.div>
      </div>
    </section>
  );
}
