import { Reveal } from "@/components/motion/Reveal";

export type Step = { day: string; title: string; text: string };

/** Vertical itinerary: one row per day along a single rule. For text-only programs. */
export default function Timeline({
  id,
  title,
  intro = "Example schedule, subject to change.",
  steps,
  tone = "paper",
}: {
  id?: string;
  title: string;
  intro?: string;
  steps: Step[];
  tone?: "paper" | "mist" | "sand";
}) {
  const bg = tone === "mist" ? "bg-mist" : tone === "sand" ? "bg-sand" : "bg-paper";
  return (
    <section id={id} className={`${bg} section scroll-mt-32`}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-36">
            <h2 className="h-xl uppercase">{title}</h2>
            {intro && <p className="mt-4 max-w-xs text-earth/70">{intro}</p>}
          </div>
        </div>
        <ol className="relative before:absolute before:bottom-3 before:left-[0.4375rem] before:top-3 before:w-px before:bg-earth/15 before:content-[''] md:col-span-8">
          {steps.map((s, i) => (
            <li key={s.day} className="relative pb-8 pl-10 last:pb-0">
              <span aria-hidden className={`absolute left-0 top-[0.3em] h-[0.9375rem] w-[0.9375rem] rounded-full border-2 border-leaf ${bg}`} />
              <Reveal y={16} delay={Math.min(i, 4) * 0.04} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                <span className="text-eyebrow uppercase tracking-[0.2em] text-leaf-deep sm:pt-1">{s.day}</span>
                <span>
                  <span className="block text-[1.2rem] uppercase leading-snug tracking-[0.03em]">{s.title}</span>
                  <span className="mt-1.5 block leading-relaxed text-earth/75">{s.text}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
