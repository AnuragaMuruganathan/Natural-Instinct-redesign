import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import SplitFeature from "@/components/sections/SplitFeature";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Bali Yoga Retreat — Health Retreat with Yoga and Meditation",
  description:
    "Natural Instinct Healing facilitate tailored group yoga retreats in Bali, in conjunction with our health and detox retreats.",
};

export default function BaliYogaRetreat() {
  return (
    <>
      <PageHero
        size="short"
        image="/images/2016/02/Bali-fasting-day-4.jpg"
        title="Bali Yoga Retreat"
        text="Tailored group yoga retreats in Bali — a holistic approach to mind, body, heart and soul."
        ctas={[{ label: "Enquire now", href: "/contact-us-enquiries" }]}
      />

      <SplitFeature
        image="/images/2019/05/yoga.jpg"
        imageAlt="Group yoga class stretching on mats"
        title="A retreat for your group"
        text="Have a group of friends looking for a unique yoga retreat? We draw on local and global networks to tailor everything — and if we can't offer exactly what you need, we'll point you to local providers who can."
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "All programs", href: "/retreats" }}
        tone="paper"
      />

      <FeatureGrid
        title="We tailor"
        tone="sand"
        cols={4}
        items={[
          { title: "Accommodation", text: "Your stay in Bali." },
          { title: "Yoga style", text: "Your preferred style of practice." },
          { title: "Activities", text: "All your preferred additional activities." },
          { title: "Healthy diet", text: "A healthy dietary program to heighten your retreat." },
        ]}
      />

      <Testimonials
        tone="earth"
        items={[
          {
            quote: "A truly mind, body and soul experience like I never expected. I’m eternally grateful to Kate & the whole team at Natural Instinct Healing.",
            name: "Justin Petrak",
            meta: "Operations Manager, Australia",
          },
          {
            quote: "Life changing, amazing, and fabulous! All you need in order to do a retreat is an open mind and the desire to change!",
            name: "Madonna Bertini",
            meta: "Hairdresser, Australia",
          },
        ]}
      />

      <CTABand
        image="/images/2013/12/retreat-15-web.jpg"
        title="Plan your yoga retreat"
        text="Tell us about your group and we'll shape the experience."
        cta={{ label: "Enquire now", href: "/contact-us-enquiries" }}
        secondary={{ label: "Bali detox retreat", href: "/bali-detox-retreat" }}
      />
    </>
  );
}
