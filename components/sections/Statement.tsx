"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Button from "@/components/ui/Button";

/** One word whose opacity follows its slice of the paragraph's scroll progress. */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.4, 1]);
  // Same markup on server and client; reduced motion shows every word at full strength via CSS.
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {word}{" "}
    </motion.span>
  );
}

/** Large brand statement whose words brighten as you scroll through it. Fully legible under reduced motion. */
export default function Statement({
  text,
  cta,
  tone = "paper",
}: {
  text: string;
  cta?: { label: string; href: string };
  tone?: "paper" | "mist" | "earth";
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 60%"] });
  const words = text.split(" ");
  const n = words.length;
  const bg = tone === "earth" ? "bg-earth text-white" : tone === "mist" ? "bg-mist" : "bg-paper";
  return (
    <section className={`${bg} section`}>
      <div className="container-x">
        <p ref={ref} className="max-w-6xl text-[clamp(1.6rem,3.6vw,3.3rem)] leading-[1.18] tracking-[-0.01em]">
          {words.map((w, i) => {
            // Each word brightens over a short window; windows overlap so the sweep reads smoothly.
            const start = (i / n) * 0.85;
            return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 0.15]} />;
          })}
        </p>
        {cta && (
          <div className="mt-8">
            <Button href={cta.href} variant={tone === "earth" ? "light" : "earth"}>
              {cta.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
