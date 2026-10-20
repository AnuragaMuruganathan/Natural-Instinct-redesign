import Image from "next/image";
import Button from "@/components/ui/Button";
import MaskReveal from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Split feature for a team bio: the original circular portrait sits on a sand panel
 * (the source PNGs are pre-cut circles, so cover-cropping them would clip the edge).
 */
export default function MemberIntro({
  name,
  portrait,
  intro,
  credentials,
  services,
}: {
  name: string;
  portrait: string;
  intro: string;
  credentials: string[];
  services: string[];
}) {
  return (
    <section className="grid bg-paper text-earth md:min-h-[540px] md:grid-cols-2">
      <MaskReveal from="left" className="relative flex items-center justify-center bg-sand px-8 py-12 md:py-16">
        <div className="relative aspect-square w-full max-w-[420px]">
          <Image src={portrait} alt={`Portrait of ${name}`} fill sizes="(min-width:768px) 420px, 80vw" className="object-contain" priority />
        </div>
      </MaskReveal>
      <div className="flex items-center">
        <Reveal className="w-full px-5 py-12 md:px-12 md:py-16 lg:px-20">
          <h2 className="h-xl uppercase">Meet {name.split(" ")[0]}</h2>
          <p className="lede mt-5 max-w-lg text-earth/75">{intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {credentials.map((c) => (
              <li key={c} className="rounded-full border border-earth/15 px-3.5 py-1.5 text-[0.85rem] text-earth/80">
                {c}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-eyebrow uppercase tracking-[0.2em] text-earth/75">Expertise + services</h3>
          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/services">Our services</Button>
            <Button href="/about-us#meet-the-team" variant="ghost">
              The whole team
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
