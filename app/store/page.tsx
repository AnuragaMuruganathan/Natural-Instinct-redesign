import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import CTABand from "@/components/sections/CTABand";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import ProductPhoto from "@/components/store/ProductPhoto";
import AddToCart from "@/components/store/AddToCart";
import { formatPrice, products } from "@/content/products";

export const metadata: Metadata = {
  title: "Store — Detox Boxes & The Essential Cleanse",
  description:
    "Guided home detox kits and Kate Reardon’s book The Essential Cleanse, from the Natural Instinct Healing team. Free shipping in Australia.",
};

export default function StorePage() {
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2018/11/Physcial-Detox-Box.jpg"
        imageAlt="The Detox Box opened, showing supplements, oil and a body brush"
        title="Cleanse at home"
        text="The tools, guides and supplements from our retreats, packed for your own kitchen. Free shipping in Australia."
      />

      <section className="section bg-paper">
        <div className="container-x">
          <h2 className="sr-only">Products</h2>
          <Stagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <StaggerItem key={p.slug} className="flex flex-col">
                <Link href={`/store/${p.slug}`} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-sand">
                    <ProductPhoto
                      image={p.images[0]}
                      alt=""
                      priority={i === 0}
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-eyebrow uppercase tracking-[0.16em]">
                      {p.kind === "digital" ? "Digital" : "Posted to you"}
                    </span>
                  </span>
                  <span className="mt-5 flex items-baseline justify-between gap-4">
                    <span className="text-[1.35rem] uppercase leading-snug tracking-[0.02em] transition-colors group-hover:text-leaf-deep">{p.name}</span>
                    <span id={`price-${p.slug}`} className="shrink-0 text-[1.2rem] tabular-nums">
                      {formatPrice(p.price)}
                    </span>
                  </span>
                  <span className="mt-1 block text-earth/70">{p.tagline}</span>
                </Link>
                <div className="mt-5">
                  <AddToCart slug={p.slug} name={p.name} compact />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-6 text-sm text-earth/60">Prices in Australian dollars (AUD).</p>
        </div>
      </section>

      <FeatureGrid
        tone="mist"
        cols={3}
        items={[
          { title: "Designed by practitioners", text: "Created by our naturopaths, nutritionists and detox experts — the same team that hosts our retreats." },
          { title: "Free shipping", text: "Physical products are posted free within Australia. Digital products are instant." },
          { title: "Secure checkout", text: "Card, Apple Pay and Google Pay through Stripe. We never see your card details." },
        ]}
      />

      <CTABand
        title="Want the full experience?"
        text="Join us on retreat in Bali, Australia or Spain, with practitioners by your side the whole way."
        cta={{ label: "Explore retreats", href: "/retreats" }}
        secondary={{ label: "Virtual retreat", href: "https://go.naturalinstincthealing.com/VirtualDetoxRetreat" }}
      />
    </>
  );
}
