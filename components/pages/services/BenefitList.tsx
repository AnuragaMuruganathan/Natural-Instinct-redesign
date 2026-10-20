import { Stagger, StaggerItem } from "@/components/motion/Reveal";

/** Benefit rows in two ruled columns: reads as a list, never leaves holes like a tile grid can. */
export default function BenefitList({
  title,
  intro,
  items,
  tone = "mist",
}: {
  title: string;
  intro?: string;
  items: string[];
  tone?: "mist" | "sand" | "earth";
}) {
  const dark = tone === "earth";
  const bg = dark ? "bg-earth text-white" : tone === "sand" ? "bg-sand" : "bg-mist";
  const line = dark ? "border-white/15" : "border-earth/15";
  return (
    <section className={`${bg} section`}>
      <div className="container-x grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="h-xl uppercase md:sticky md:top-28">{title}</h2>
          {intro && <p className={`mt-4 max-w-sm ${dark ? "text-white/70" : "text-earth/70"}`}>{intro}</p>}
        </div>
        <Stagger className={`grid border-t sm:grid-cols-2 sm:gap-x-10 md:col-span-8 ${line}`} gap={0.05}>
          {items.map((b, i) => (
            <StaggerItem key={b} className={`flex items-start gap-4 border-b py-4 md:py-5 ${line}`}>
              <span className={`mt-[0.2em] text-sm tabular-nums ${dark ? "text-leaf" : "text-leaf-deep"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[1.05rem] leading-snug">{b}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
