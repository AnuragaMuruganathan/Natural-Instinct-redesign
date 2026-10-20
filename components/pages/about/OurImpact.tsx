import Image from "next/image";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

const eco = [
  "Organic produce wherever possible",
  "Natural, organic beauty & cleaning products",
  "All food waste composted into our organic garden",
  "Other waste recycled with a local eco-recycling business",
  "Partnering with local businesses that share a sustainable vision",
];

const partners = [
  {
    logo: "/images/2013/08/More-than-Me-1.jpg",
    name: "More Than Me",
    text: "Getting girls off the street and into school in Liberia, West Africa — shared with us by board member Erica Duncan on retreat.",
  },
  {
    logo: "/images/2013/08/Taman-Petanu-Logo.png",
    name: "Taman Petanu",
    text: "Our Bali neighbours: a model community for sustainability and permaculture, whose members join us on retreat year after year.",
  },
];

/** "Our impact" — B1G1 giving, eco commitments and community partners. Anchor target: #our-impact. */
export default function OurImpact() {
  return (
    <section id="our-impact" className="scroll-mt-20 bg-sand text-earth">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden md:min-h-full">
          <Photo src="/images/2013/12/retreat-7-web.jpg" alt="Tropical garden at our Ubud retreat centre" sizes="(min-width:768px) 50vw, 100vw" />
        </div>
        <Reveal className="px-5 py-12 md:px-12 md:py-16 lg:px-20">
          <h2 className="h-xl uppercase">Our impact</h2>
          <p className="lede mt-5 max-w-lg text-earth/75">
            Everyone deserves health and happiness. Through our lifetime partnership with B1G1: Business for Good, every touch point —
            a retreat booking, a newsletter sign-up — gives to others less fortunate.
          </p>
          <h3 className="mt-8 text-eyebrow uppercase tracking-[0.2em] text-earth/75">A leading eco retreat centre in Ubud</h3>
          <ul className="mt-4 grid gap-2.5">
            {eco.map((e) => (
              <li key={e} className="flex items-start gap-3">
                <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                <span>{e}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="https://www.b1g1.com/" variant="ghost">
              About B1G1
            </Button>
          </div>
        </Reveal>
      </div>
      <div className="border-t border-earth/10 bg-paper">
        <Stagger className="container-x grid gap-px md:grid-cols-2">
          {partners.map((p) => (
            <StaggerItem key={p.name} className="flex items-center gap-6 py-8 md:py-10 md:pr-10">
              <div className="relative h-20 w-28 shrink-0 md:h-24 md:w-36">
                <Image src={p.logo} alt={`${p.name} logo`} fill sizes="144px" className="object-contain" />
              </div>
              <div>
                <h3 className="text-[1.15rem] uppercase tracking-[0.04em]">{p.name}</h3>
                <p className="mt-1.5 text-[0.95rem] text-earth/75">{p.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
