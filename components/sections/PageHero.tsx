import Photo from "@/components/ui/Photo";
import Parallax from "@/components/motion/Parallax";
import Button from "@/components/ui/Button";
import HeroTitle from "./HeroTitle";

type Cta = { label: string; href: string };

/** Full-bleed image hero. Every page opens with one so the header can sit transparent over it. */
export default function PageHero({
  image,
  title,
  text,
  ctas = [],
  size = "tall",
  position,
  align = "bottom",
}: {
  image: string;
  title: string;
  text?: string;
  ctas?: Cta[];
  size?: "full" | "tall" | "short";
  position?: string;
  align?: "bottom" | "center";
}) {
  const h = size === "full" ? "min-h-[100svh]" : size === "tall" ? "min-h-[78svh]" : "min-h-[56svh]";
  return (
    <section data-dark className={`relative isolate flex ${h} overflow-hidden bg-earth text-white`}>
      <Parallax>
        <Photo src={image} alt="" priority position={position} />
      </Parallax>
      <div className="absolute inset-0 -z-0 bg-gradient-to-t from-earth/85 via-earth/55 to-earth/30" />
      {/* Top scrim keeps the transparent white header nav readable over bright photos */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-0 h-40 bg-gradient-to-b from-earth/70 to-transparent" />
      <div
        className={`container-x relative z-10 flex w-full flex-col pb-12 pt-32 md:pb-16 ${
          align === "center" ? "items-center justify-center text-center" : "justify-end"
        }`}
      >
        <HeroTitle text={title} className={`display max-w-5xl ${align === "center" ? "mx-auto" : ""}`} />
        {(text || ctas.length > 0) && (
          <div className={`mt-6 flex flex-col gap-8 md:mt-8 ${align === "center" ? "items-center" : "items-start"}`}>
            {text && <p className="lede max-w-xl text-white/90">{text}</p>}
            {ctas.length > 0 && (
              <div className={`flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col ${align === "center" ? "justify-center" : ""}`}>
                {ctas.map((c, i) => (
                  <Button key={c.href} href={c.href} variant={i === 0 ? "leaf" : "ghost-light"} className="max-sm:w-full max-sm:justify-center">
                    {c.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
