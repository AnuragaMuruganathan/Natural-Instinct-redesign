import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export default function StatsBand({
  stats,
  tone = "earth",
}: {
  stats: { value: string; label: string }[];
  tone?: "earth" | "leaf" | "mist";
}) {
  const n = stats.length;
  // Brand green is too light for white text, so the leaf band uses earth text.
  const bg = tone === "earth" ? "bg-earth text-white" : tone === "leaf" ? "bg-leaf text-earth" : "bg-mist text-earth";
  const line = tone === "earth" ? "border-white/15" : "border-earth/15";
  const muted = tone === "earth" ? "text-white/75" : tone === "leaf" ? "text-earth/75" : "text-earth/70";
  // 3 stats sit in one row even on phones (no orphan cell); 2 stats stay in a narrower centred band.
  const grid = n === 3 ? "grid-cols-3" : n === 2 ? "max-w-3xl grid-cols-2" : n >= 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1";
  const divider = (i: number) => {
    if (i === 0) return "";
    if (n >= 4) return `${i % 2 ? "border-l pl-5" : ""} md:border-l md:pl-8`;
    return n === 3 ? "border-l pl-3 sm:pl-5 md:pl-8" : "border-l pl-5 md:pl-8";
  };
  return (
    <section className={bg} data-dark={tone === "earth" || undefined}>
      <Stagger className={`container-x grid ${grid}`}>
        {stats.map((s, i) => (
          <StaggerItem key={s.label} className={`flex flex-col gap-2 py-8 md:py-10 ${divider(i)} ${line}`}>
            {/* Long values (e.g. price ranges) step down so they fit a half-width phone cell. */}
            <span
              className={`min-w-0 break-words leading-[1.05] ${
                s.value.length > 7
                  ? "text-[1.5rem] sm:text-4xl md:text-5xl"
                  : n === 3
                    ? "text-[1.75rem] sm:text-4xl md:text-6xl"
                    : "text-4xl md:text-6xl"
              }`}
            >
              {s.value}
            </span>
            <span className={`text-eyebrow uppercase ${n === 3 ? "tracking-[0.08em] sm:tracking-[0.16em]" : "tracking-[0.16em]"} ${muted}`}>{s.label}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
