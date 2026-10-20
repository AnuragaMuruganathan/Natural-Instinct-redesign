import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import SplitFeature from "@/components/sections/SplitFeature";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
import DaySchedule from "@/components/pages/retreats/DaySchedule";
import FactList from "@/components/pages/retreats/FactList";
import { awards } from "@/lib/awards";
import { links, benefits, complaints, baliDays, baliInclusions, nextDate, yearOf } from "@/content/retreats";

export const metadata: Metadata = {
  title: "Bali Detox, Fasting & Cleansing Retreat",
  description:
    "Our Simply Renew program focuses on detox and cleansing through fasting, purging long-term accumulated toxins and acid wastes from the body.",
};

// Next dates are computed against "now"; re-evaluate daily so past dates drop off.
export const revalidate = 86400;

const HERO = "/images/2016/02/Bali-fasting-day-1.jpg";
const CTA_IMAGE = "/images/2016/02/Bali-fasting-day-5.jpg";
const SECTION_IMAGES = [
  HERO,
  CTA_IMAGE,
  "/images/2016/02/bali-fasting-detox-2.jpg",
  "/images/2013/12/retreat-5-web.jpg",
  "/images/2013/12/retreat-4-web.jpg",
  ...baliDays.map((d) => d.image),
];

const gallery = [
  { src: "/images/2013/12/retreat-15-web.jpg", alt: "Retreat pavilion and pool" },
  { src: "/images/2013/12/retreat-1-web.jpg", alt: "Retreat pool garden" },
  { src: "/images/2013/12/retreat-17-web.jpg", alt: "Balinese joglo in the garden" },
  { src: "/images/2013/12/retreat-3-web.jpg", alt: "Retreat centre" },
  { src: "/images/2013/12/retreat-4-web.jpg", alt: "Retreat centre" },
  { src: "/images/2013/12/retreat-5-web.jpg", alt: "Retreat centre" },
  { src: "/images/2013/12/retreat-7-web.jpg", alt: "Retreat centre" },
  { src: "/images/2023/11/Tjumpuan-ridge-Ubud.jpg", alt: "Tjampuhan ridge, Ubud" },
].filter((g) => !SECTION_IMAGES.includes(g.src));

export default function BaliDetoxRetreat() {
  const next = nextDate("bali");
  return (
    <>
      <PageHero
        size="full"
        image={HERO}
        title="Bali Fasting Detox Retreat"
        text={
          next
            ? `Our award-winning signature program in Ubud — a fasting detox that cleanses body, mind and spirit. Next retreat dates: ${next.label}.`
            : "Our award-winning signature program in Ubud — a fasting detox that cleanses body, mind and spirit. New dates coming soon — join the waitlist to hear first."
        }
        ctas={[
          { label: "Book now", href: "/bookings" },
          { label: "Join the waitlist", href: links.baliWaitlist },
        ]}
      />

      <StatsBand
        stats={[
          next ? { value: next.short, label: `Next retreat · ${yearOf(next)}` } : { value: "Ubud", label: "Our Bali retreat centre" },
          { value: "7 / 10", label: "Night programs" },
          { value: "4–5", label: "Detox shakes a day" },
          { value: "5", label: "Massages · 10-night program" },
        ]}
      />

      <SplitFeature
        image="/images/2016/02/bali-fasting-detox-2.jpg"
        imageAlt="Fresh coconut with frangipani"
        title="Press restart"
        text="Simply Renew purges long-term accumulated toxins and acid wastes, so every cell works better — building energy, strength and vitality, and assisting weight loss. Practitioner-prescribed herbs pull toxins out through the elimination pathways, supported by:"
        bullets={["Colonics & enemas", "Steam baths & saunas", "Dry skin brushing & massage", "Gentle exercise"]}
        tone="paper"
      >
        <FactList
          rows={[
            { label: "Location", value: "Ubud, Bali" },
            { label: "Next dates", value: next ? next.label : "New dates coming soon" },
            { label: "Programs", value: "7 night · 10 night" },
          ]}
        />
      </SplitFeature>

      <InclusionList
        title="What's included"
        text="Everything you need for a deep, supported cleanse — from airport pick-up to break-fast."
        items={baliInclusions}
        tone="sand"
        cta={{ label: "Book now", href: "/bookings" }}
        secondary={{ label: "Join waitlist", href: links.baliWaitlist }}
      />

      <SplitFeature
        image="/images/2013/12/retreat-5-web.jpg"
        imageAlt="Cushioned day bed looking out to the palms"
        title="The health benefits"
        text="Each guest takes away their own unique experience. Common benefits include:"
        bullets={benefits}
        tone="earth"
        reverse
      />
      <SplitFeature
        image="/images/2013/12/retreat-4-web.jpg"
        imageAlt="Sunlit room with sheer curtains at the retreat"
        title="Who is it for?"
        text="We believe everybody would benefit from a fasting detox at some point. Common pre-fast complaints:"
        bullets={complaints}
        tone="mist"
      />

      <DaySchedule
        title="A 10‑night journey"
        intro="Example of a 10-night schedule, subject to change."
        days={baliDays}
        cols={4}
        tone="paper"
        cta={
          next
            ? { label: "Reserve your place", text: next.label, href: "/bookings" }
            : { label: "Join the waitlist", text: "New dates coming soon", href: links.baliWaitlist }
        }
      />

      <Testimonials
        tone="earth"
        items={[
          {
            quote:
              "The 10 Day Fasting program in Bali has changed my life and has got me excited about my future… I can't thank enough the loving and enthusiastic staff for guiding me through my special journey.",
            name: "Jemma Allman",
            meta: "Receptionist & Barista, Australia",
          },
          {
            quote:
              "I have not only worked on myself physically, but I have worked on the emotional and spiritual. The peace I feel within is amazing… you have made my stay unbelievable and worth every moment.",
            name: "Paula Rance",
            meta: "Farmer, Australia",
          },
        ]}
      />

      <Gallery
        title="Life at the retreat"
        tone="mist"
        images={gallery}
      />

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} />

      <CTABand
        image={CTA_IMAGE}
        title="Come home to yourself"
        text="Spaces are limited and retreats sell out well in advance."
        cta={{ label: "Book now", href: "/bookings" }}
        secondary={{ label: "Join waitlist", href: links.baliWaitlist }}
      />
    </>
  );
}
