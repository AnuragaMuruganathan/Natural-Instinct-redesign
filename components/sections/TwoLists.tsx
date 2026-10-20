import { Reveal } from "@/components/motion/Reveal";

type List = { title: string; text?: string; items: string[] };

/** Two related lists side by side on earth (e.g. "Who it's for" / "What you may notice"). */
export default function TwoLists({
  id,
  title,
  left,
  right,
}: {
  id?: string;
  title?: string;
  left: List;
  right: List;
}) {
  return (
    <section id={id} data-dark className="section scroll-mt-32 bg-earth text-white">
      <div className="container-x">
        {title && <h2 className="h-xl mb-10 max-w-3xl uppercase md:mb-14">{title}</h2>}
        <div className="grid gap-12 md:grid-cols-2 md:gap-0">
          {[left, right].map((l, k) => (
            <Reveal key={l.title} delay={k * 0.1} className={k === 1 ? "md:border-l md:border-white/15 md:pl-12 lg:pl-16" : "md:pr-12 lg:pr-16"}>
              <h3 className="h-md uppercase">{l.title}</h3>
              {l.text && <p className="mt-3 text-white/70">{l.text}</p>}
              <ul className="mt-6 border-t border-white/15">
                {l.items.map((it) => (
                  <li key={it} className="flex items-start gap-4 border-b border-white/15 py-3.5">
                    <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                    <span className="text-[1.02rem] leading-snug text-white/90">{it}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
