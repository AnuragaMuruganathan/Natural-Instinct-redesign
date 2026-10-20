import Photo from "@/components/ui/Photo";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

/** Sticky heading + photo on the left, a compact day-by-day list on the right. */
export default function DaySchedule({
  title,
  note,
  image,
  days,
  tone = "mist",
}: {
  title: string;
  note?: string;
  image: string;
  days: string[];
  tone?: "mist" | "sand" | "paper";
}) {
  const bg = tone === "sand" ? "bg-sand" : tone === "paper" ? "bg-paper" : "bg-mist";
  return (
    <section className={`${bg} section`}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <Reveal className="md:sticky md:top-28">
            <h2 className="h-xl uppercase">{title}</h2>
            {note && <p className="mt-3 text-earth/75">{note}</p>}
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-sm">
              <Photo src={image} alt="" sizes="(min-width:768px) 40vw, 100vw" />
            </div>
          </Reveal>
        </div>
        <Stagger className="border-t border-earth/15 md:col-span-7" gap={0.04}>
          {days.map((d, i) => (
            <StaggerItem key={i} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-earth/15 py-5 md:grid-cols-[6rem_1fr] md:py-6">
              <span className="text-eyebrow uppercase tracking-[0.18em] text-leaf-deep">Day {i + 1}</span>
              <p className="text-earth/80">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
