import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Parallax from "@/components/motion/Parallax";
import MaskReveal from "@/components/motion/MaskReveal";
import Button from "@/components/ui/Button";
import HeroTitle from "./HeroTitle";

type Cta = { label: string; href: string };
type Fact = { label: string; value: string };
type Eyebrow = string | { label: string; href: string };

/**
 * Page opener in four layouts:
 * - image: full-bleed photo (destination pages). The header sits transparent and white over it.
 * - split: type on paper beside a tall photo (program and detail pages).
 * - editorial: oversized type on paper with a wide inset photo below (hub pages).
 * - plain: compact text header on sand, no photo (utility pages, so content starts at once).
 * Light layouts set data-hero="light" so the transparent header switches to dark text.
 */
export default function PageHero({
  variant = "image",
  image,
  title,
  text,
  eyebrow,
  facts,
  ctas = [],
  size = "tall",
  position,
  align = "bottom",
  imageAlt = "",
}: {
  variant?: "image" | "split" | "editorial" | "plain";
  image?: string;
  title: string;
  text?: string;
  eyebrow?: Eyebrow;
  /** Short label/value pairs shown under the intro (dates, length, location…). */
  facts?: Fact[];
  ctas?: Cta[];
  /** image variant only. */
  size?: "full" | "tall" | "short";
  position?: string;
  /** image variant only. */
  align?: "bottom" | "center";
  imageAlt?: string;
}) {
  if (variant === "image" && image) {
    return <ImageHero {...{ image, title, text, eyebrow, facts, ctas, size, position, align }} />;
  }

  const buttons = ctas.length > 0 && (
    <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:flex-col">
      {ctas.map((c, i) => (
        <Button key={c.href} href={c.href} variant={i === 0 ? "leaf" : "ghost"} className="max-sm:w-full max-sm:justify-center">
          {c.label}
        </Button>
      ))}
    </div>
  );

  if (variant === "split" && image) {
    return (
      <section data-hero="light" className="bg-paper text-earth">
        <div className="grid md:min-h-[88svh] md:grid-cols-12">
          <div className="container-x flex flex-col justify-end pb-12 pt-10 md:col-span-6 md:max-w-none md:pb-16 md:pl-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))] md:pr-12 md:pt-36 lg:col-span-7 lg:pr-16">
            <EyebrowLine eyebrow={eyebrow} />
            <HeroTitle text={title} className="h-xl max-w-3xl uppercase md:text-[clamp(2.4rem,4.6vw,4.4rem)]" />
            {text && <p className="lede mt-6 max-w-xl text-earth/75">{text}</p>}
            <FactRow facts={facts} />
            {buttons && <div className="mt-8">{buttons}</div>}
          </div>
          <MaskReveal from="right" className="relative min-h-[340px] overflow-hidden max-md:order-first max-md:mt-[72px] md:col-span-6 lg:col-span-5">
            <Photo src={image} alt={imageAlt} priority position={position} sizes="(min-width:1024px) 42vw, (min-width:768px) 50vw, 100vw" />
          </MaskReveal>
        </div>
      </section>
    );
  }

  if (variant === "editorial" && image) {
    return (
      <section data-hero="light" className="bg-paper pt-28 text-earth md:pt-40">
        <div className="container-x">
          <EyebrowLine eyebrow={eyebrow} />
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
            <HeroTitle text={title} className="display md:col-span-8" />
            {(text || buttons) && (
              <div className="flex flex-col gap-6 md:col-span-4 md:pb-2">
                {text && <p className="lede text-earth/75">{text}</p>}
                {buttons}
              </div>
            )}
          </div>
          <FactRow facts={facts} />
        </div>
        <div className="container-x mt-10 md:mt-14">
          <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand sm:aspect-[21/9]">
            <Parallax amount={10}>
              <Photo src={image} alt={imageAlt} priority position={position} sizes="(min-width:1320px) 1240px, 100vw" />
            </Parallax>
          </MaskReveal>
        </div>
      </section>
    );
  }

  // plain
  return (
    <section data-hero="light" className="bg-sand pb-12 pt-28 text-earth md:pb-16 md:pt-40">
      <div className="container-x grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        <div className="md:col-span-8">
          <EyebrowLine eyebrow={eyebrow} />
          <HeroTitle text={title} className="h-xl max-w-4xl uppercase md:text-[clamp(2.6rem,5vw,4.6rem)]" />
        </div>
        {(text || buttons) && (
          <div className="flex flex-col gap-6 md:col-span-4 md:pb-1">
            {text && <p className="text-[1.05rem] leading-relaxed text-earth/75">{text}</p>}
            {buttons}
          </div>
        )}
      </div>
      {facts && (
        <div className="container-x">
          <FactRow facts={facts} />
        </div>
      )}
    </section>
  );
}

function EyebrowLine({ eyebrow, dark = false }: { eyebrow?: Eyebrow; dark?: boolean }) {
  if (!eyebrow) return null;
  const cls = `mb-5 inline-flex items-center gap-3 text-eyebrow uppercase tracking-[0.2em] ${dark ? "text-white/85" : "text-leaf-deep"}`;
  const dash = <span aria-hidden className={`h-px w-8 ${dark ? "bg-white/60" : "bg-leaf-deep/60"}`} />;
  return typeof eyebrow === "string" ? (
    <p className={cls}>
      {dash}
      {eyebrow}
    </p>
  ) : (
    <Link href={eyebrow.href} className={`${cls} min-h-11 transition-opacity hover:opacity-70`}>
      {dash}
      {eyebrow.label}
    </Link>
  );
}

function FactRow({ facts, dark = false }: { facts?: Fact[]; dark?: boolean }) {
  if (!facts?.length) return null;
  const line = dark ? "border-white/25" : "border-earth/15";
  return (
    <dl className={`mt-8 grid grid-cols-2 border-t sm:flex sm:flex-wrap ${line}`}>
      {facts.map((f) => (
        <div key={f.label} className={`border-b py-3 pr-6 sm:border-b-0 sm:pr-10 ${line}`}>
          <dt className={`text-eyebrow uppercase tracking-[0.18em] ${dark ? "text-white/70" : "text-earth/60"}`}>{f.label}</dt>
          <dd className="mt-1 text-[1.1rem]">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ImageHero({
  image,
  title,
  text,
  eyebrow,
  facts,
  ctas,
  size,
  position,
  align,
}: {
  image: string;
  title: string;
  text?: string;
  eyebrow?: Eyebrow;
  facts?: Fact[];
  ctas: Cta[];
  size: "full" | "tall" | "short";
  position?: string;
  align: "bottom" | "center";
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
        <EyebrowLine eyebrow={eyebrow} dark />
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
        <FactRow facts={facts} dark />
      </div>
    </section>
  );
}
