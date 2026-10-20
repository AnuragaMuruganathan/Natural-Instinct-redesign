import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type Day = { day: string; title: string; text: string; image?: string };

const grids = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/** Day-by-day program. Image cards when days have photos, bordered tiles otherwise. Optional closing CTA tile. */
export default function DaySchedule({
  title,
  intro = "Example schedule, subject to change.",
  days,
  cols = 4,
  tone = "mist",
  cta,
}: {
  title: string;
  intro?: string;
  days: Day[];
  cols?: 2 | 3 | 4;
  tone?: "paper" | "mist" | "sand";
  cta?: { label: string; text?: string; href: string };
}) {
  const bg = tone === "mist" ? "bg-mist" : tone === "sand" ? "bg-sand" : "bg-paper";
  const external = cta && /^https?:/.test(cta.href);
  return (
    <section className={`${bg} section`}>
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
          {intro && <p className="max-w-md text-earth/70">{intro}</p>}
        </div>
        <div
          role="region"
          aria-label={title}
          // `relative` keeps absolutely positioned children (sr-only labels) inside the scroll area.
          className="relative max-md:-mx-5 max-md:snap-x max-md:snap-mandatory max-md:scroll-px-5 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:px-5 max-md:pb-2"
        >
          <Stagger className={`grid gap-3 md:gap-4 max-md:flex ${grids[cols]}`} gap={0.05}>
            {days.map((d) => (
              <StaggerItem key={d.day} className="flex flex-col overflow-hidden rounded-sm bg-white max-md:w-[80%] max-md:shrink-0 max-md:snap-start">
                {d.image && (
                  <div className="relative aspect-[15/8] overflow-hidden">
                    <Photo
                      src={d.image}
                      alt={d.title}
                      sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 80vw"
                      className="transition-transform duration-[1400ms] ease-out hover:scale-[1.06]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <span className="text-eyebrow uppercase tracking-[0.2em] text-leaf-deep">{d.day}</span>
                  <h3 className="mt-2 text-[1.15rem] uppercase leading-snug tracking-[0.03em]">{d.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-earth/70">{d.text}</p>
                </div>
              </StaggerItem>
            ))}
            {cta && (
              <StaggerItem className="flex max-md:w-[80%] max-md:shrink-0 max-md:snap-start">
                {(() => {
                  const cls =
                    "group flex w-full flex-col justify-between gap-6 rounded-sm bg-leaf p-6 text-earth transition-colors duration-500 hover:bg-earth hover:text-white md:min-h-[220px] md:p-8";
                  const inner = (
                    <>
                      <span className="h-md uppercase">{cta.label}</span>
                      <span className="flex items-end justify-between gap-4">
                        {cta.text && <span className="text-[0.95rem] opacity-90">{cta.text}</span>}
                        <svg aria-hidden width="28" height="14" viewBox="0 0 18 10" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                          <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                      </span>
                    </>
                  );
                  return external ? (
                    <a href={cta.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  ) : (
                    <Link href={cta.href} className={cls}>
                      {inner}
                    </Link>
                  );
                })()}
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
