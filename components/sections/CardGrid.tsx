import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type Card = { title: string; text?: string; image: string; href: string; meta?: string };

function CardLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const grids = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

const sizesFor = {
  2: "(min-width:640px) 50vw, 100vw",
  3: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw",
  4: "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw",
} as const;

/** Image cards with overlaid text: a dense, near-gapless grid. */
export default function CardGrid({
  title,
  intro,
  cards,
  cols = 3,
  tone = "paper",
  aspect,
  cta = "Explore",
}: {
  title?: string;
  intro?: string;
  cards: Card[];
  cols?: 2 | 3 | 4;
  tone?: "paper" | "mist" | "earth";
  /** Tailwind aspect class(es). Default: 4:3 on phones (shorter stack), 4:5 from sm up. */
  aspect?: string;
  /** Label of the in-card call to action. */
  cta?: string;
}) {
  const ratio = aspect ?? "aspect-[4/3] sm:aspect-[4/5]";
  // Text is bottom-anchored: reserve a fixed two-line description slot on every card so titles line up across a row.
  const anyText = cards.some((c) => c.text);
  const bg = tone === "mist" ? "bg-mist" : tone === "earth" ? "bg-earth text-white" : "bg-paper";
  return (
    <section className={`${bg} section`}>
      <div className="container-x">
        {title && (
          <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
            <h2 className={`h-xl uppercase ${intro ? "max-w-2xl" : ""}`}>{title}</h2>
            {intro && <p className={`max-w-md ${tone === "earth" ? "text-white/70" : "text-earth/70"}`}>{intro}</p>}
          </div>
        )}
        <Stagger className={`grid gap-3 md:gap-4 ${grids[cols]}`}>
          {cards.map((c) => (
            <StaggerItem key={c.href + c.title}>
              <CardLink href={c.href} className={`group relative block ${ratio} overflow-hidden rounded-sm bg-earth text-white`}>
                <Photo
                  src={c.image}
                  alt=""
                  sizes={sizesFor[cols]}
                  className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth/95 via-earth/55 to-earth/10" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  {c.meta && (
                    <span className="mb-3 inline-block rounded-full bg-earth/80 px-2.5 py-1 text-eyebrow uppercase tracking-[0.16em] text-white">
                      {c.meta}
                    </span>
                  )}
                  <h3 className="h-md uppercase">{c.title}</h3>
                  {anyText && (
                    <p className="mt-2 line-clamp-2 min-h-[3.2em] text-[0.95rem] leading-[1.6] text-white/80">{c.text}</p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-2 text-eyebrow uppercase tracking-[0.18em] text-white/90">
                    {cta}
                    <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                </div>
              </CardLink>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
