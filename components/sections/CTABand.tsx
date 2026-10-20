import Photo from "@/components/ui/Photo";
import Parallax from "@/components/motion/Parallax";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

/** Full-bleed photographic call to action. */
export default function CTABand({
  image,
  title,
  text,
  cta,
  secondary,
}: {
  image: string;
  title: string;
  text?: React.ReactNode;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section data-dark className="relative isolate overflow-hidden bg-earth text-white">
      <Parallax amount={18}>
        <Photo src={image} alt="" />
      </Parallax>
      <div className="absolute inset-0 bg-earth/60" />
      {/* Extra weight behind the copy (left), lighter toward the right so the photo still reads */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-earth/45 via-earth/25 to-transparent" />
      <Reveal className="container-x relative z-10 flex flex-col items-start gap-8 py-20 md:py-24">
        <div className="max-w-2xl">
          <h2 className="h-xl uppercase">{title}</h2>
          {text && <p className="lede mt-4 text-white/90">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col">
          <Button href={cta.href} className="max-sm:w-full max-sm:justify-center">
            {cta.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="ghost-light" className="max-sm:w-full max-sm:justify-center">
              {secondary.label}
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  );
}
