import Image from "next/image";
import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type Person = { name: string; role: string; image: string; href?: string; text?: string };

export default function PeopleGrid({
  id,
  title,
  people,
  tone = "paper",
}: {
  id?: string;
  title: string;
  people: Person[];
  tone?: "paper" | "mist";
}) {
  return (
    <section id={id} className={`${tone === "mist" ? "bg-mist" : "bg-paper"} section scroll-mt-20`}>
      <div className="container-x">
        <h2 className="h-xl mb-8 uppercase md:mb-10">{title}</h2>
        <Stagger className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-4 lg:grid-cols-3">
          {people.map((p) => {
            const body = (
              <>
                <div className="relative aspect-square overflow-hidden rounded-sm bg-sand">
                  <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-1 border-b border-earth/15 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:py-4">
                  <h3 className="text-[1.05rem] uppercase tracking-[0.04em] sm:text-[1.25rem]">{p.name}</h3>
                  <span className="text-sm text-earth/70 sm:text-right">{p.role}</span>
                </div>
                {p.text && <p className="mt-3 text-[0.95rem] text-earth/70 sm:text-base">{p.text}</p>}
                {p.href && (
                  <span className="mt-3 inline-flex min-h-11 items-center gap-2 text-eyebrow uppercase tracking-[0.18em] text-leaf-deep">
                    Read bio
                    <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                )}
              </>
            );
            return (
              <StaggerItem key={p.name}>
                {p.href ? (
                  <Link href={p.href} className="group block">
                    {body}
                  </Link>
                ) : (
                  <div className="group">{body}</div>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
