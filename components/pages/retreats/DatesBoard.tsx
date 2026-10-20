import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type DateRow = {
  name: string;
  place: string;
  dates: string;
  note: string;
  prices?: string[];
  image: string;
  learn: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

/** Retreat schedule: one full-width row per retreat with photo, dates, prices and booking buttons. */
export default function DatesBoard({ title, intro, rows }: { title: string; intro?: string; rows: DateRow[] }) {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
          {intro && <p className="max-w-md text-earth/70">{intro}</p>}
        </div>
        <Stagger className="grid gap-3 md:gap-4">
          {rows.map((r) => {
            const ext = /^https?:/.test(r.learn);
            const hasDate = /\d/.test(r.dates);
            const learnCls =
              "mt-3 inline-flex min-h-11 items-center gap-1.5 text-[0.8125rem] uppercase tracking-[0.18em] underline underline-offset-4 hover:text-leaf-deep";
            return (
              <StaggerItem key={r.name} className="grid overflow-hidden rounded-sm bg-mist md:grid-cols-12">
                <div className="relative min-h-[220px] md:col-span-4 md:min-h-[280px]">
                  <Photo src={r.image} alt={r.name} sizes="(min-width:768px) 33vw, 100vw" />
                </div>
                <div className="flex flex-col justify-between gap-6 p-6 md:col-span-8 md:flex-row md:p-10">
                  <div className="max-w-md">
                    <span className="text-[0.8125rem] uppercase tracking-[0.2em] text-leaf-deep">{r.place}</span>
                    <h3 className="h-lg mt-2 uppercase">{r.name}</h3>
                    <p className="mt-3 text-earth/75">{r.note}</p>
                    {ext ? (
                      <a href={r.learn} target="_blank" rel="noopener noreferrer" className={learnCls} aria-label={`Learn more about ${r.name} (opens in new tab)`}>
                        Learn more
                        <span aria-hidden>↗</span>
                      </a>
                    ) : (
                      <Link href={r.learn} className={learnCls} aria-label={`Learn more about ${r.name}`}>
                        Learn more
                      </Link>
                    )}
                  </div>
                  <div className="flex flex-col gap-4 max-md:order-first md:min-w-[260px] md:items-end md:text-right">
                    <div>
                      {hasDate ? (
                        <>
                          <span className="block text-[0.8125rem] uppercase tracking-[0.2em] text-earth/70">Dates</span>
                          <span className="mt-1 block text-[1.5rem] leading-tight">{r.dates}</span>
                        </>
                      ) : r.dates.toLowerCase() !== r.primary.label.toLowerCase() ? (
                        <span className="inline-block rounded-full bg-earth/5 px-3 py-1 text-sm">{r.dates}</span>
                      ) : null}
                      {r.prices?.map((p) => (
                        <span key={p} className="mt-1 block text-earth/75">
                          {p}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      <Button href={r.primary.href}>{r.primary.label}</Button>
                      {r.secondary && (
                        <Button href={r.secondary.href} variant="ghost">
                          {r.secondary.label}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
