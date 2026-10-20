import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import type { Room } from "@/content/rooms";

/** All seven rooms in a gapless grid: the first card spans two columns so 7 tiles fill 2 rows of 4. */
export default function RoomCards({
  title,
  intro,
  rooms,
  tone = "paper",
  children,
}: {
  title: string;
  intro?: string;
  rooms: Room[];
  tone?: "paper" | "mist" | "sand";
  /** Optional row under the grid (e.g. an "All rooms" link). */
  children?: React.ReactNode;
}) {
  const bg = tone === "mist" ? "bg-mist" : tone === "sand" ? "bg-sand" : "bg-paper";
  return (
    <section className={`${bg} section`}>
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
          {intro && <p className="max-w-md text-earth/70">{intro}</p>}
        </div>
        <Stagger className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {rooms.map((r, i) => (
            <StaggerItem key={r.slug} className={i === 0 ? "sm:col-span-2" : ""}>
              <Link
                href={`/room-options/${r.slug}`}
                className={`group relative block overflow-hidden rounded-sm bg-earth text-white ${
                  // Phones: fixed min-height only (aspect + min-height would widen the card past the screen).
                  i === 0 ? "min-h-[21rem] sm:h-full" : "min-h-[21rem] sm:aspect-[4/5] sm:min-h-0"
                }`}
              >
                <Photo
                  src={r.card}
                  alt={r.name}
                  sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"}
                  className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth/95 via-earth/55 to-earth/10" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <span className="mb-3 inline-block rounded-full bg-earth/80 px-2.5 py-1 text-eyebrow uppercase tracking-[0.16em] text-white">
                    {r.tier}
                  </span>
                  <h3 className="h-md uppercase">{r.name}</h3>
                  {/* Full summary (short, single sentence): never cut off mid-sentence */}
                  <p className="mt-2 max-w-md text-[0.92rem] leading-[1.55] text-white/80">{r.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-eyebrow uppercase tracking-[0.18em] text-white/90">
                    View room
                    <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        {children && <div className="mt-8 md:mt-10">{children}</div>}
      </div>
    </section>
  );
}
