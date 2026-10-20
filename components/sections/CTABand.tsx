import Photo from "@/components/ui/Photo";
import Parallax from "@/components/motion/Parallax";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

type Link = { label: string; href: string };

/**
 * Closing call to action. With an image: a full-bleed photographic band.
 * Without one: a brand-green panel on paper, for pages that already open on a photo
 * or that should end quietly.
 */
export default function CTABand({
  image,
  title,
  text,
  cta,
  secondary,
  tone = "leaf",
  surface = "paper",
}: {
  image?: string;
  title: string;
  text?: React.ReactNode;
  cta: Link;
  secondary?: Link;
  /** Panel variant only. */
  tone?: "leaf" | "sand";
  /** Panel variant only: the section colour around the panel, to avoid matching the section above. */
  surface?: "paper" | "mist";
}) {
  if (!image) {
    return (
      <section className={`section ${surface === "mist" ? "bg-mist" : "bg-paper"}`}>
        <Reveal className="container-x">
          <div className={`grid gap-8 rounded-sm p-8 md:grid-cols-12 md:items-end md:gap-10 md:p-14 ${tone === "leaf" ? "bg-leaf" : "bg-sand"} text-earth`}>
            <div className="md:col-span-7">
              <h2 className="h-xl uppercase">{title}</h2>
              {text && <p className="lede mt-4 max-w-xl text-earth/85">{text}</p>}
            </div>
            <div className="flex flex-wrap gap-3 max-sm:flex-col md:col-span-5 md:justify-end">
              <Button href={cta.href} variant="earth" className="max-sm:w-full max-sm:justify-center">
                {cta.label}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="ghost" className="max-sm:w-full max-sm:justify-center">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    );
  }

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
