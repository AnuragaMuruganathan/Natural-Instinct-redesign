"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Clip-path wipe for imagery as it enters the viewport. Appears instantly (no wipe) under reduced motion. */
export default function MaskReveal({
  children,
  className = "",
  from = "bottom",
}: {
  children: React.ReactNode;
  className?: string;
  from?: "bottom" | "left" | "right";
}) {
  // Same element on server and client (no hydration mismatch); under reduced motion the wipe is skipped (duration 0).
  const reduce = useReducedMotion();
  const start =
    from === "left" ? "inset(0 100% 0 0)" : from === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
  return (
    <motion.div
      className={className}
      initial={{ clipPath: start }}
      whileInView={{ clipPath: "inset(0 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
    >
      {children}
    </motion.div>
  );
}
