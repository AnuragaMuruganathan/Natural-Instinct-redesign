"use client";

import { useId, useState } from "react";
import Image from "next/image";
import type { GuestStory } from "@/content/testimonials";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

/** Dense masonry wall of guest stories (CSS columns, so cards keep their natural height). */
const STEP = 12;

export default function TestimonialWall({ title, stories }: { title: string; stories: GuestStory[] }) {
  const [shown, setShown] = useState(STEP);
  const listId = useId();
  const visible = stories.slice(0, shown);
  const remaining = stories.length - visible.length;
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <h2 className="h-xl mb-8 max-w-3xl uppercase md:mb-10">{title}</h2>
        <ul id={listId} className="columns-1 gap-3 sm:columns-2 md:gap-4 lg:columns-3 xl:columns-4">
          {visible.map((s) => (
            <li key={s.name + s.meta} className="mb-3 break-inside-avoid rounded-sm bg-paper p-6 md:mb-4">
              <svg aria-hidden width="26" height="20" viewBox="0 0 26 20" className="text-leaf" fill="currentColor">
                <path d="M0 20V12.3C0 5.2 3.6 1 10.8 0l1 2.6C7.7 3.6 5.8 6 5.6 9.6h5.2V20H0Zm14.2 0V12.3C14.2 5.2 17.8 1 25 0l1 2.6c-4.1 1-6 3.4-6.2 7H25V20H14.2Z" />
              </svg>
              <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-earth/85">{s.quote}</blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-earth/10 pt-4">
                {s.image ? (
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-mist">
                    <Image src={s.image} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                ) : (
                  <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-[0.85rem] tracking-[0.08em] text-leaf-deep">
                    {initials(s.name)}
                  </span>
                )}
                <span className="min-w-0">
                  <span className="block text-[0.82rem] uppercase tracking-[0.16em]">{s.name}</span>
                  <span className="block text-[0.82rem] leading-snug text-earth/70">{s.meta}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
        {remaining > 0 && (
          <div className="mt-8 flex flex-col items-center gap-2">
            <button
              type="button"
              aria-controls={listId}
              onClick={() => setShown((n) => n + STEP)}
              className="inline-flex min-h-12 items-center rounded-full border border-earth/30 px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-earth transition-colors hover:border-earth hover:bg-earth hover:text-white"
            >
              Show more stories
            </button>
            <p className="text-sm text-earth/70" aria-live="polite">
              Showing {visible.length} of {stories.length}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
