import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import CardGrid from "@/components/sections/CardGrid";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";
import ServiceIntro from "@/components/pages/services/ServiceIntro";
import BenefitList from "@/components/pages/services/BenefitList";
import { getService, services } from "@/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: `${s.title}: ${s.summary}`, openGraph: { images: [s.image] } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const idx = services.findIndex((x) => x.slug === slug);
  const others = [1, 2, 3].map((k) => services[(idx + k) % services.length]);

  return (
    <>
      <PageHero
        variant="split"
        image={s.hero ?? s.image}
        position={s.position}
        imageAlt={s.title}
        eyebrow={{ label: "Services", href: "/services" }}
        title={s.heroTitle}
        text={s.lede}
        ctas={[
          { label: "Book a consult", href: "/contact-us-enquiries" },
          { label: "All services", href: "/services" },
        ]}
      />

      <ServiceIntro title={s.whatTitle} text={s.what} howTitle={s.howTitle} how={s.how} availability={s.availability} tone="mist" />

      <BenefitList title="Benefits" items={s.benefits} tone="sand" />

      {s.testimonials && <Testimonials items={s.testimonials} tone="paper" />}

      <CardGrid
        title="More therapies"
        cols={3}
        layout="stacked"
        tone="mist"
        cards={others.map((o) => ({ title: o.title, text: o.summary, image: o.image, href: `/services/${o.slug}` }))}
      />

      <CTABand
        title="Book a consult"
        text="Reach out and we’ll find a time that suits you."
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "All services", href: "/services" }}
      />
    </>
  );
}
