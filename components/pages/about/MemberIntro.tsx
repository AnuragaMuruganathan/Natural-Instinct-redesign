import Image from "next/image";
import Button from "@/components/ui/Button";
import MaskReveal from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Team bio: credentials and services.
 * With a portrait: split feature with the original circular portrait on a sand panel
 * (the source PNGs are pre-cut circles, so cover-cropping them would clip the edge).
 * Without one (the page hero already shows the person): a text-only two-column band.
 */
export default function MemberIntro({
  name,
  portrait,
  intro,
  credentials,
  services,
  tone = "paper",
}: {
  name: string;
  portrait?: string;
  intro?: string;
  credentials: string[];
  services: string[];
  tone?: "paper" | "mist" | "sand";
}) {
  const bg = tone === "mist" ? "bg-mist" : tone === "sand" ? "bg-sand" : "bg-paper";
  const first = name.split(" ")[0];

  const chips = (
    <ul className="mt-6 flex flex-wrap gap-2">
      {credentials.map((c) => (
        <li key={c} className="rounded-full border border-earth/15 px-3.5 py-1.5 text-[0.85rem] text-earth/80">
          {c}
        </li>
      ))}
    </ul>
  );
  const serviceList = (
    <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
      {services.map((s) => (
        <li key={s} className="flex items-start gap-3">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
  const buttons = (
    <div className="mt-8 flex flex-wrap gap-3">
      <Button href="/services">Our services</Button>
      <Button href="/about-us#meet-the-team" variant="ghost">
        The whole team
      </Button>
    </div>
  );

  if (!portrait) {
    return (
      <section className={`${bg} section text-earth`}>
        <Reveal className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h2 className="h-xl uppercase">Meet {first}</h2>
            {intro && <p className="lede mt-5 max-w-lg text-earth/75">{intro}</p>}
            {chips}
          </div>
          <div className="md:col-span-7 md:pt-2">
            <h3 className="text-eyebrow uppercase tracking-[0.2em] text-earth/75">Expertise + services</h3>
            {serviceList}
            {buttons}
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section className={`grid ${bg} text-earth md:min-h-[540px] md:grid-cols-2`}>
      <MaskReveal from="left" className="relative flex items-center justify-center bg-sand px-8 py-12 md:py-16">
        <div className="relative aspect-square w-full max-w-[420px]">
          <Image src={portrait} alt={`Portrait of ${name}`} fill sizes="(min-width:768px) 420px, 80vw" className="object-contain" priority />
        </div>
      </MaskReveal>
      <div className="flex items-center">
        <Reveal className="w-full px-5 py-12 md:px-12 md:py-16 lg:px-20">
          <h2 className="h-xl uppercase">Meet {first}</h2>
          {intro && <p className="lede mt-5 max-w-lg text-earth/75">{intro}</p>}
          {chips}
          <h3 className="mt-8 text-eyebrow uppercase tracking-[0.2em] text-earth/75">Expertise + services</h3>
          {serviceList}
          {buttons}
        </Reveal>
      </div>
    </section>
  );
}
