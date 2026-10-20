import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type Feature = { title: string; text?: string };

/** Numbered, bordered tiles that tile edge to edge (no floating cards). */
export default function FeatureGrid({
  title,
  intro,
  items,
  cols = 3,
  tone = "paper",
}: {
  title?: string;
  intro?: string;
  items: Feature[];
  cols?: 2 | 3 | 4;
  tone?: "paper" | "mist" | "earth" | "sand";
}) {
  const dark = tone === "earth";
  const bg = dark ? "bg-earth text-white" : tone === "mist" ? "bg-mist" : tone === "sand" ? "bg-sand" : "bg-paper";
  const grid = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section className={`${bg} section`}>
      <div className="container-x">
        {title && (
          <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
            <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
            {intro && <p className={`max-w-md ${dark ? "text-white/70" : "text-earth/70"}`}>{intro}</p>}
          </div>
        )}
        <Stagger className={`grid border-l border-t ${dark ? "border-white/15" : "border-earth/15"} ${grid}`}>
          {items.map((f, i) => (
            <StaggerItem
              key={f.title}
              className={`border-b border-r md:p-8 ${cols === 4 ? "p-4 sm:p-6" : "p-6"} ${dark ? "border-white/15" : "border-earth/15"}`}
            >
              <span className={`text-sm tabular-nums ${dark ? "text-leaf" : "text-leaf-deep"}`}>{String(i + 1).padStart(2, "0")}</span>
              <h3
                className={`uppercase leading-snug tracking-[0.04em] ${cols === 4 ? "mt-3 text-[1rem] sm:mt-4 sm:text-[1.2rem]" : "mt-4 text-[1.2rem]"}`}
              >
                {f.title}
              </h3>
              {f.text && (
                <p className={`mt-3 ${cols === 4 ? "text-[0.92rem] sm:text-[0.98rem]" : "text-[0.98rem]"} ${dark ? "text-white/70" : "text-earth/70"}`}>
                  {f.text}
                </p>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
