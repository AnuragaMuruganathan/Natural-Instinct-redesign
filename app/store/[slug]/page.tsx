import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CardGrid from "@/components/sections/CardGrid";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import ProductGallery from "@/components/store/ProductGallery";
import AddToCart from "@/components/store/AddToCart";
import { formatPrice, getProduct, products } from "@/content/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: `${p.name} — Store`, description: p.summary, openGraph: { images: [p.images[0].src] } };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug);
  const withImages = p.list?.items.every((it) => it.image);

  return (
    <>
      <section data-hero="light" className="flex min-h-[100svh] items-center bg-paper pb-12 pt-[calc(72px+1rem)] text-earth md:pb-10 md:pt-[calc(84px+2.5rem)] [@media(max-height:760px)]:md:pb-5 [@media(max-height:760px)]:md:pt-[calc(84px+1rem)]">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
          <div className="md:col-span-6 lg:col-span-6">
            <ProductGallery images={p.images} name={p.name} />
          </div>
          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <div>
              <h1 className="h-xl uppercase">{p.name}</h1>
              <p className="mt-2 text-earth/70">{p.tagline}</p>
              <p className="mt-6 text-[1.75rem] tabular-nums [@media(max-height:760px)]:mt-3">
                {formatPrice(p.price)} <span className="text-sm text-earth/60">AUD</span>
              </p>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-earth/80 [@media(max-height:760px)]:mt-3 [@media(max-height:760px)]:text-[0.98rem]">{p.summary}</p>
              <div className="mt-8 [@media(max-height:760px)]:mt-5">
                <AddToCart slug={p.slug} name={p.name} />
              </div>
              <dl className="mt-4 border-t border-earth/15">
                <div className="flex justify-between gap-6 border-b border-earth/15 py-3.5">
                  <dt className="text-eyebrow uppercase tracking-[0.16em] text-earth/60">Delivery</dt>
                  <dd className="text-right">{p.kind === "digital" ? "Instant digital access" : "Free shipping in Australia"}</dd>
                </div>
                <div className="flex justify-between gap-6 border-b border-earth/15 py-3.5">
                  <dt className="text-eyebrow uppercase tracking-[0.16em] text-earth/60">Payment</dt>
                  <dd className="text-right">Secure checkout by Stripe</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-5">
            <h2 className="h-lg uppercase">About the {p.kind === "digital" ? "resources" : p.slug === "theessentialcleanse" ? "book" : "kit"}</h2>
            <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-earth/80">
              {p.intro.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Reveal>
          {p.list && (
            <div className="md:col-span-7">
              <h2 className="h-md uppercase">{p.list.title}</h2>
              {withImages ? (
                <Stagger className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3" gap={0.04}>
                  {p.list.items.map((it) => (
                    <StaggerItem key={it.name}>
                      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
                        <Image src={it.image!} alt="" fill sizes="(min-width:768px) 18vw, 45vw" className="object-cover" />
                      </div>
                      <h3 className="mt-3 text-[1rem] uppercase tracking-[0.03em]">{it.name}</h3>
                      {it.text && <p className="mt-1 text-[0.92rem] leading-snug text-earth/70">{it.text}</p>}
                    </StaggerItem>
                  ))}
                </Stagger>
              ) : (
                <ul className="mt-6 border-t border-earth/15">
                  {p.list.items.map((it) => (
                    <li key={it.name} className="flex items-start gap-4 border-b border-earth/15 py-3.5">
                      <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-deep" />
                      <span>{it.name}</span>
                    </li>
                  ))}
                </ul>
              )}
              {p.outro && (
                <div className="mt-8 space-y-4 text-earth/80">
                  {p.outro.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <CardGrid
        title="You may also like"
        layout="stacked"
        cols={2}
        aspect="aspect-[16/10]"
        cards={others.map((o) => ({ title: o.name, meta: formatPrice(o.price), text: o.tagline, image: o.images[0].src, href: `/store/${o.slug}` }))}
      />
    </>
  );
}
