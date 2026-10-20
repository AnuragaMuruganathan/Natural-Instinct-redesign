"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;

/** The active Lenis instance, or null (reduced motion / not yet mounted). */
export function getLenis(): Lenis | null {
  return instance;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: true });
    instance = lenis;
    return () => {
      if (instance === lenis) instance = null;
      lenis.destroy();
    };
  }, []);
  return null;
}
