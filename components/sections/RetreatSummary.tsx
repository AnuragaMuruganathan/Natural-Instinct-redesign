import Button from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

type Link = { label: string; href: string };

/**
 * Retreat overview: the pitch on the left, a sticky "at a glance" card on the right
 * with the facts a guest compares (dates, length, price, venue) and the booking buttons.
 */
export default function RetreatSummary({
  id = "overview",
  title,
  text,
  bullets,
  facts,
  cta,
  secondary,
  note,
  tone = "paper",
  children,
}: {
  id?: string;
  title: string;
  text: string | string[];
  bullets?: string[];
  facts: { label: string; value: string }[];
  cta: Link;
  secondary?: Link;
  /** Small print under the buttons (deposit terms, waitlist hint…). */
  note?: string;
  /** Use mist after a light (split/editorial) hero so two paper sections don't touch. */
  tone?: "paper" | "mist";
  children?: React.ReactNode;
}) {
  const paras = Array.isArray(text) ? text : [text];
  return (
    <section id={id} className={`section scroll-mt-32 ${tone === "mist" ? "bg-mist" : "bg-paper"}`}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-7">
          <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[1.1rem] leading-relaxed text-earth/80">
            {paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {bullets && (
            <ul className="mt-6 grid max-w-2xl gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {children}
        </Reveal>
        <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
          <Reveal delay={0.1} className="rounded-sm bg-earth p-6 text-white md:sticky md:top-36 md:p-8" data-dark>
            <p className="text-eyebrow uppercase tracking-[0.2em] text-leaf">At a glance</p>
            <dl className="mt-4 border-t border-white/15">
              {facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-3.5">
                  <dt className="text-eyebrow uppercase tracking-[0.16em] text-white/70">{f.label}</dt>
                  <dd className="text-right text-[1.05rem]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3">
              <Button href={cta.href} className="w-full justify-center">
                {cta.label}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="ghost-light" className="w-full justify-center">
                  {secondary.label}
                </Button>
              )}
            </div>
            {note && <p className="mt-4 text-[0.9rem] leading-snug text-white/70">{note}</p>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
