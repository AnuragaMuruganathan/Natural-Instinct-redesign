import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type IndexItem = { title: string; text?: string; meta?: string; image: string; href: string };

/**
 * Numbered editorial index: one ruled row per item with a thumbnail.
 * Reads as a catalogue rather than another wall of image cards.
 */
export default function IndexList({
  id,
  title,
  intro,
  items,
  tone = "paper",
}: {
  id?: string;
  title?: string;
  intro?: string;
  items: IndexItem[];
  tone?: "paper" | "mist";
}) {
  return (
    <section id={id} className={`${tone === "mist" ? "bg-mist" : "bg-paper"} section scroll-mt-24`}>
      <div className="container-x">
        {title && (
          <div className="mb-8 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
            <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
            {intro && <p className="max-w-md text-earth/70">{intro}</p>}
          </div>
        )}
        <Stagger className="border-t border-earth/15" gap={0.05}>
          {items.map((it, i) => {
            const ext = /^https?:/.test(it.href);
            const cls = "group grid grid-cols-[5.5rem_1fr] items-center gap-4 py-4 sm:grid-cols-[3rem_9rem_1fr_auto] sm:gap-6 md:py-5 lg:grid-cols-[4rem_12rem_1fr_14rem_auto]";
            const inner = (
              <>
                <span className="hidden text-sm tabular-nums text-leaf-deep sm:block">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-sand">
                  <Photo src={it.image} alt="" sizes="(min-width:1024px) 192px, 144px" className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]" />
                </span>
                <span className="min-w-0">
                  {it.meta && <span className="mb-1 block text-eyebrow uppercase tracking-[0.18em] text-leaf-deep lg:hidden">{it.meta}</span>}
                  <span className="block text-[1.15rem] uppercase leading-snug tracking-[0.02em] transition-colors group-hover:text-leaf-deep md:text-[1.45rem]">
                    {it.title}
                  </span>
                  {it.text && <span className="mt-1 hidden text-earth/70 sm:block">{it.text}</span>}
                </span>
                <span className="hidden text-eyebrow uppercase tracking-[0.18em] text-earth/60 lg:block">{it.meta}</span>
                <span aria-hidden className="hidden h-11 w-11 items-center justify-center rounded-full border border-earth/20 transition-colors group-hover:border-earth group-hover:bg-earth group-hover:text-white sm:flex">
                  <svg width="16" height="10" viewBox="0 0 18 10" fill="none">
                    <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </span>
              </>
            );
            return (
              <StaggerItem key={it.href + it.title} className="border-b border-earth/15">
                {ext ? (
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ) : (
                  <Link href={it.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
