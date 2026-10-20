"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type PostCard = {
  id: number;
  slug: string;
  date: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  image: string;
  kind: string;
};

const STEP = 9;
const KIND_ORDER = ["Article", "Lean In podcast", "Your Space"];
const KIND_LABEL: Record<string, string> = { Article: "Articles", "Lean In podcast": "Lean In", "Your Space": "Your Space" };

/** Interactive part of PostGrid: kind filter chips + "Load more" pagination. */
export default function PostGridClient({ cards, filters = true }: { cards: PostCard[]; filters?: boolean }) {
  const [kind, setKind] = useState<string | null>(null);
  const [shown, setShown] = useState(STEP);
  const listId = useId();

  const kinds = useMemo(() => {
    const present = new Set(cards.map((c) => c.kind));
    return KIND_ORDER.filter((k) => present.has(k));
  }, [cards]);
  const showFilters = filters && kinds.length > 1 && cards.length > STEP;

  const filtered = kind ? cards.filter((c) => c.kind === kind) : cards;
  const visible = filtered.slice(0, shown);
  const remaining = filtered.length - visible.length;

  const chip = (label: string, value: string | null) => {
    const active = kind === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={active}
        onClick={() => {
          setKind(value);
          setShown(STEP);
        }}
        className={`inline-flex min-h-11 items-center rounded-full border px-5 text-[0.8125rem] uppercase tracking-[0.16em] transition-colors ${
          active ? "border-earth bg-earth text-white" : "border-earth/25 text-earth hover:border-earth"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <>
      {showFilters && (
        <div role="group" aria-label="Filter posts" className="mb-8 flex flex-wrap gap-2">
          {chip("All", null)}
          {kinds.map((k) => chip(KIND_LABEL[k] ?? k, k))}
        </div>
      )}
      <div id={listId}>
        <Stagger key={kind ?? "all"} className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
          {visible.map((p) => (
            <StaggerItem key={p.id}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-sand">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex items-center gap-3 text-[0.8125rem] uppercase tracking-[0.18em] text-earth/70">
                  <span className="text-leaf-deep">{p.kind}</span>
                  <span aria-hidden>·</span>
                  <time dateTime={p.date}>{p.dateLabel}</time>
                </div>
                <h3 className="mt-2 text-[1.3rem] leading-snug text-pretty transition-colors group-hover:text-leaf-deep">{p.title}</h3>
                {p.excerpt && <p className="mt-2 line-clamp-2 text-[0.98rem] text-earth/75">{p.excerpt}</p>}
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      {remaining > 0 && (
        <div className="mt-10 flex flex-col items-center gap-2">
          <button
            type="button"
            aria-controls={listId}
            onClick={() => setShown((n) => n + STEP)}
            className="inline-flex min-h-12 items-center rounded-full border border-earth/30 px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-earth transition-colors hover:border-earth hover:bg-earth hover:text-white"
          >
            Load more
          </button>
          <p className="text-sm text-earth/70" aria-live="polite">
            Showing {visible.length} of {filtered.length}
          </p>
        </div>
      )}
    </>
  );
}
