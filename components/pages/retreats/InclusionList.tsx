"use client";

import { useId, useState } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

type Tone = "paper" | "mist" | "sand" | "earth";

/** Heading column + dense two/three-column checklist. For long inclusion / benefit lists. */
export default function InclusionList({
  title,
  text,
  items,
  tone = "sand",
  cta,
  secondary,
  aside,
}: {
  title: string;
  text?: string;
  items: string[];
  tone?: Tone;
  cta?: { label: string; href: string };
  secondary?: { label: string; href: string };
  aside?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const LIMIT = 6;
  const collapsible = items.length > LIMIT;
  const dark = tone === "earth";
  const bg = dark ? "bg-earth text-white" : tone === "mist" ? "bg-mist" : tone === "sand" ? "bg-sand" : "bg-paper";
  const line = dark ? "border-white/15" : "border-earth/15";
  return (
    <section className={`${bg} section`}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal className="md:sticky md:top-28">
            <h2 className="h-xl uppercase">{title}</h2>
            {text && <p className={`lede mt-5 ${dark ? "text-white/75" : "text-earth/75"}`}>{text}</p>}
            {aside}
            {(cta || secondary) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {cta && <Button href={cta.href}>{cta.label}</Button>}
                {secondary && (
                  <Button href={secondary.href} variant={dark ? "ghost-light" : "ghost"}>
                    {secondary.label}
                  </Button>
                )}
              </div>
            )}
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <div id={listId}>
            <Stagger className={`grid border-t sm:grid-cols-2 sm:gap-x-10 ${line}`} gap={0.03}>
              {items.map((it, i) => (
                <StaggerItem
                  key={it}
                  className={`flex items-start gap-4 border-b py-4 ${line} ${collapsible && !expanded && i >= LIMIT ? "max-md:hidden" : ""}`}
                >
                  <span className={`mt-[0.15em] w-7 shrink-0 text-sm tabular-nums ${dark ? "text-leaf" : "text-leaf-deep"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.02rem] leading-snug">{it}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          {collapsible && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={listId}
              onClick={() => setExpanded((e) => !e)}
              className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-[0.8125rem] uppercase tracking-[0.18em] transition-colors md:hidden ${
                dark ? "border-white/40 hover:bg-white hover:text-earth" : "border-earth/30 hover:bg-earth hover:text-white"
              }`}
            >
              {expanded ? "Show fewer" : `Show all ${items.length}`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
