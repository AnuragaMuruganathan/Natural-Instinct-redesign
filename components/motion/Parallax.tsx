"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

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
  // scale 1.04 leaves ~2% spare on each edge; cap the drift below that so edges never show.
  const drift = Math.min(amount, 14) / 8;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-drift}%`, `${drift}%`]);

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`}>
      {/* Same markup on server and client (no hydration mismatch); reduced motion cancels the transform in CSS. */}
      <motion.div style={{ y, scale: 1.04 }} className="absolute inset-0 will-change-transform motion-reduce:!transform-none motion-reduce:will-change-auto">
        {children}
      </motion.div>
    </div>
  );
}
