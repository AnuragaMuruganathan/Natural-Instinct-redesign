import { Reveal } from "@/components/motion/Reveal";

/** "What it is" band: heading + condensed text on the left, how-it-works steps and delivery on the right. */
export default function ServiceIntro({
  title,
  text,
  howTitle,
  how,
  availability,
  tone = "paper",
}: {
  title: string;
  text: string;
  howTitle?: string;
  how?: string[];
  availability: string;
  tone?: "paper" | "mist";
}) {
  return (
    <section className={`${tone === "mist" ? "bg-mist" : "bg-paper"} section`}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-6 lg:col-span-6">
          <h2 className="h-xl uppercase">{title}</h2>
          <p className="lede mt-5 max-w-xl text-earth/75">{text}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4 md:col-span-6 lg:col-span-5 lg:col-start-8">
          <div className="rounded-sm bg-earth p-6 text-white md:p-8">
            <span className="text-eyebrow uppercase tracking-[0.2em] text-leaf">Sessions</span>
            <p className="mt-2 text-[1.2rem] leading-snug">{availability}</p>
          </div>
          {how && how.length > 0 && (
            <div className="rounded-sm border border-earth/15 p-6 md:p-8">
              {howTitle && <h3 className="text-[1.15rem] uppercase tracking-[0.04em]">{howTitle}</h3>}
              <ol className="mt-4 grid gap-3">
                {how.map((h, i) => (
                  <li key={h} className="flex gap-4">
                    <span className="mt-0.5 text-sm tabular-nums text-leaf-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-earth/80">{h}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
