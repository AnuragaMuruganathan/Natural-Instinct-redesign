import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import CardGrid from "@/components/sections/CardGrid";
import SplitFeature from "@/components/sections/SplitFeature";
import CTABand from "@/components/sections/CTABand";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Naturopathic, nutritional and energy-healing consultations with Natural Instinct Healing — in person in Bali or via Zoom or video call, phone and email.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        image="/images/2016/02/bali-transformation-retreat-2.jpg"
        position="60% 40%"
        eyebrow="Nine therapies · in person or online"
        title="Our therapy services"
        text="Naturopathy, nutrition and energy healing — one-to-one support for body, mind and spirit."
        ctas={[{ label: "Book a consult", href: "/contact-us-enquiries" }]}
      />

      <CardGrid
        title="Choose your therapy"
        intro="Nine ways to work with us, from naturopathic consultations to corporate wellness programs."
        cols={3}
        layout="stacked"
        tone="mist"
        cards={services.map((s) => ({
          title: s.title,
          text: s.summary,
          image: s.image,
          href: `/services/${s.slug}`,
        }))}
      />

      <SplitFeature
        image="/images/2013/12/retreat-4-web.jpg"
        title="In person or from home"
        text="Most consultations are available in person, or via Zoom or video call, phone or email — wherever you are."
        bullets={["In-person sessions", "Zoom or video-call consults", "Phone consults", "Email consults"]}
        cta={{ label: "Enquire now", href: "/contact-us-enquiries" }}
        secondary={{ label: "Free health call", href: "/contact-us-enquiries/health-accelerator-call" }}
        tone="sand"
      />

      <CTABand
        image="/images/2013/12/retreat-15-web.jpg"
        title="Ready to begin?"
        text="Tell us what you’d like to change or heal, and we’ll guide you to the right therapy."
        cta={{ label: "Book a consult", href: "/contact-us-enquiries" }}
        secondary={{ label: "Explore retreats", href: "/retreats" }}
      />
    </>
  );
}
