import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import MaskReveal from "@/components/motion/MaskReveal";
import { Reveal } from "@/components/motion/Reveal";

export type Tone = "paper" | "mist" | "sand" | "earth" | "leaf";
const tones: Record<Tone, string> = {
  paper: "bg-paper text-earth",
  mist: "bg-mist text-earth",
  sand: "bg-sand text-earth",
  earth: "bg-earth text-white",
  leaf: "bg-leaf text-earth",
};

/** Edge-to-edge image beside a compact text column. The image fills its half, so there is no dead space. */
export default function SplitFeature({
  image,
  imageAlt = "",
  title,
  text,
  bullets,
  cta,
  secondary,
  reverse = false,
  tone = "paper",
  position,
  children,
}: {
  image: string;
  imageAlt?: string;
  title: string;
  text?: string;
  bullets?: string[];
  cta?: { label: string; href: string };
  secondary?: { label: string; href: string };
  reverse?: boolean;
  tone?: Tone;
  position?: string;
  children?: React.ReactNode;
}) {
  // White text only on earth; the brand green is too light for white text (2.1:1), so leaf uses earth text.
  const dark = tone === "earth";
  // Outer edge of the text column lines up with the .container-x content line (1320px max, 2.5rem gutter from md).
  // (Class names are written out in full so Tailwind can detect them.)
  const pad = reverse
    ? "md:pl-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))] md:pr-12 lg:pr-20"
    : "md:pr-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))] md:pl-12 lg:pl-20";
  // Two bullet columns only when every bullet is short; long ones read better in a single column.
  const shortBullets = !!bullets && bullets.every((b) => b.length < 28);
  return (
    <section data-dark={dark || undefined} className={`${tones[tone]} grid md:min-h-[540px] md:grid-cols-2`}>
      <MaskReveal
        from={reverse ? "right" : "left"}
        className={`relative min-h-[320px] overflow-hidden md:min-h-full ${reverse ? "md:order-2" : ""}`}
      >
        <Photo
          src={image}
          alt={imageAlt}
          sizes="(min-width: 768px) 50vw, 100vw"
          position={position}
          className="transition-transform duration-[1600ms] ease-out hover:scale-[1.04]"
        />
      </MaskReveal>
      <div className="flex items-center">
        <Reveal className={`w-full px-5 py-12 md:py-16 ${pad}`}>
          <h2 className="h-xl uppercase">{title}</h2>
          {text && <p className={`lede mt-5 max-w-lg ${dark ? "text-white/80" : tone === "leaf" ? "text-earth/85" : "text-earth/75"}`}>{text}</p>}
          {bullets && (
            <ul className={`mt-6 grid ${shortBullets ? "gap-x-6 gap-y-2.5 sm:grid-cols-2" : "max-w-xl gap-y-3"}`}>
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className={`mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full ${tone === "leaf" ? "bg-earth" : "bg-leaf"}`}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {children}
          {(cta || secondary) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {cta && (
                <Button href={cta.href} variant={tone === "leaf" ? "earth" : "leaf"}>
                  {cta.label}
                </Button>
              )}
              {secondary && (
                <Button href={secondary.href} variant={dark ? "ghost-light" : "ghost"}>
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
