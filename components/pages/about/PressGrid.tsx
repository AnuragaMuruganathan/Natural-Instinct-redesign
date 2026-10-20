import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type PressItem = { outlet: string; headline: string; image: string; href: string };

/** Grid of press features, each linking out to the original article or PDF. */
export default function PressGrid({ title, items }: { title: string; items: PressItem[] }) {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <h2 className="h-xl mb-8 uppercase md:mb-10">{title}</h2>
        <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {items.map((it) => (
            <StaggerItem key={it.href} className="h-full">
              <a href={it.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand">
                  <Image
                    src={it.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 18vw, (min-width:768px) 30vw, 45vw"
                    className="object-contain p-6 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="mt-3 block text-[0.8125rem] uppercase tracking-[0.2em] text-leaf-deep">{it.outlet}</span>
                <h3 className="mt-1 text-[1.02rem] leading-snug">{it.headline}</h3>
                <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-2 text-[0.8125rem] uppercase tracking-[0.2em] text-earth/75 group-hover:text-earth">
                  Read article
                  <span className="sr-only"> (opens in new tab)</span>
                  <svg aria-hidden width="14" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
