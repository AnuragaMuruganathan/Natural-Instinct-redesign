import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

/** Earth-toned band of local Balinese team portraits. Scrolls sideways on phones, one row on desktop. */
export default function LocalTeam({
  title,
  text,
  people,
}: {
  title: string;
  text: string;
  people: { name: string; image: string }[];
}) {
  return (
    <section className="section bg-earth text-white">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
          <p className="max-w-md text-white/70">{text}</p>
        </div>
        <Stagger className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-7 md:overflow-visible md:px-0">
          {people.map((p) => (
            <StaggerItem key={p.name} className="w-[42vw] shrink-0 snap-start sm:w-[30vw] md:w-auto">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-earth-soft">
                <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 14vw, (min-width:768px) 25vw, 42vw" className="object-cover" />
              </div>
              <p className="mt-3 text-eyebrow uppercase tracking-[0.2em] text-white/85">{p.name}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
