"use client";

import { Children, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type QA = { q: string; a: string };

export default function FAQ({
  title = "Questions",
  items,
  aside,
  tone = "paper",
}: {
  title?: string;
  items: QA[];
  aside?: React.ReactNode;
  tone?: "paper" | "mist";
}) {
  return (
    <section className={`${tone === "mist" ? "bg-mist" : "bg-paper"} section`}>
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <h2 className="h-xl uppercase">{title}</h2>
            {aside != null && Children.toArray(aside)}
          </div>
        </div>
        <FAQList items={items} className="md:col-span-8" />
      </div>
    </section>
  );
}

/** Accordion list on its own, for pages that lay out their question groups themselves. */
export function FAQList({ items, className = "" }: { items: QA[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className={`border-t border-earth/15 ${className}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} className="border-b border-earth/15">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.15rem] leading-snug text-pretty transition-colors hover:text-leaf-deep md:text-[1.25rem]"
              >
                <span>{it.q}</span>
                <span
                  aria-hidden
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-earth/20 text-xl transition-transform duration-300 ${isOpen ? "rotate-45 border-leaf bg-leaf text-earth" : ""}`}
                >
                  +
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-earth/75">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
