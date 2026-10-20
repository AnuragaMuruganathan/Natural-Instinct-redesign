"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Wraps an absolutely-filled image layer and drifts it gently on scroll.
 * Scale is kept low (1.04) so low-resolution sources are not visibly upscaled; static under reduced motion.
 */
export default function Parallax({
  children,
  amount = 14,
  className = "",
}: {
  children: React.ReactNode;
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // scale 1.04 leaves ~2% spare on each edge; cap the drift below that so edges never show.
  const drift = Math.min(amount, 14) / 8;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-drift}%`, `${drift}%`]);

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`}>
      <motion.div style={reduce ? { y: 0, scale: 1 } : { y, scale: 1.04 }} className={`absolute inset-0 ${reduce ? "" : "will-change-transform"}`}>
        {children}
      </motion.div>
    </div>
  );
}
