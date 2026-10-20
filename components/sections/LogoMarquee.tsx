import Image from "next/image";
import { dims } from "@/lib/img";

/**
 * Awards and press logos at one visual height. Phones: a static 3-column grid.
 * From md: an infinite, slow strip that pauses on hover; static under reduced motion.
 */
export default function LogoMarquee({
  title,
  logos,
  tone = "paper",
}: {
  title?: string;
  logos: { src: string; alt: string }[];
  tone?: "paper" | "mist";
}) {
  const row = [...logos, ...logos];
  const logo = (l: { src: string; alt: string }, hidden: boolean, cls: string) => {
    const { width, height } = dims(l.src);
    return <Image src={l.src} alt={hidden ? "" : l.alt} width={width} height={height} sizes="200px" className={`w-auto object-contain ${cls}`} />;
  };
  return (
    <section className={`${tone === "mist" ? "bg-mist" : "bg-paper"} overflow-hidden py-10 md:py-12`}>
      {title && (
        <div className="container-x mb-6 md:mb-8">
          <h2 className="text-eyebrow uppercase tracking-[0.18em] text-earth/70">{title}</h2>
        </div>
      )}
      {/* Phones (and reduced motion): static grid */}
      <ul className="container-x grid grid-cols-3 items-center justify-items-center gap-x-6 gap-y-8 md:hidden md:motion-reduce:grid md:motion-reduce:grid-cols-4" aria-label={title ? undefined : "Awards"}>
        {logos.map((l) => (
          <li key={l.src} className="flex h-14 items-center">
            {logo(l, false, "h-12 max-w-full")}
          </li>
        ))}
      </ul>
      {/* md+: marquee (the second half of the row is a decorative duplicate) */}
      <div className="group relative hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] md:block md:motion-reduce:hidden">
        <ul className="flex w-max animate-[marquee_40s_linear_infinite] items-center gap-20 group-hover:[animation-play-state:paused]">
          {row.map((l, i) => (
            <li key={i} aria-hidden={i >= logos.length} className="flex h-16 shrink-0 items-center">
              {logo(l, i >= logos.length, "h-14 max-w-[13rem]")}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
