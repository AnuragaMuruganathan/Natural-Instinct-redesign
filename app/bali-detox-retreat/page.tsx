import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import PageNav from "@/components/sections/PageNav";
import RetreatSummary from "@/components/sections/RetreatSummary";
import TwoLists from "@/components/sections/TwoLists";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
import DaySchedule from "@/components/pages/retreats/DaySchedule";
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
const SECTION_IMAGES = [HERO, ...baliDays.map((d) => d.image)];

const gallery = [
  { src: "/images/2016/02/Bali-fasting-day-5.jpg", alt: "Guests resting by the pool on retreat" },
  { src: "/images/2016/02/bali-fasting-detox-2.jpg", alt: "Fresh coconut with frangipani" },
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
  const book = { label: "Book now", href: "/bookings" };
  const waitlist = { label: "Join the waitlist", href: links.baliWaitlist };
  return (
    <>
      <PageHero
        size="full"
        image={HERO}
        eyebrow={{ label: "Retreats", href: "/retreats" }}
        title="Bali Fasting Detox Retreat"
        text="Our award-winning signature program in Ubud — a fasting detox that cleanses body, mind and spirit."
        facts={[
          { label: "Next retreat", value: next ? next.label : "Dates coming soon" },
          { label: "Programs", value: "7 or 10 nights" },
          { label: "Where", value: "Ubud, Bali" },
        ]}
        ctas={[book, waitlist]}
      />

      <PageNav
        label="Retreat sections"
        items={[
          { id: "overview", label: "Overview" },
          { id: "included", label: "Included" },
          { id: "for-you", label: "Is it for you?" },
          { id: "program", label: "Program" },
          { id: "stories", label: "Stories" },
          { id: "gallery", label: "Gallery" },
        ]}
        cta={book}
      />

      <RetreatSummary
        title="Press restart"
        text={[
          "Simply Renew purges long-term accumulated toxins and acid wastes, so every cell works better — building energy, strength and vitality, and assisting weight loss.",
          "Practitioner-prescribed herbs pull toxins out through the elimination pathways, with 4–5 detox shakes a day, supported by:",
        ]}
        bullets={["Colonics & enemas", "Steam baths & saunas", "Dry skin brushing & massage", "Gentle exercise"]}
        facts={[
          { label: "Location", value: "Ubud, Bali" },
          { label: next ? `Next · ${yearOf(next)}` : "Next dates", value: next ? next.short : "Coming soon" },
          { label: "Programs", value: "7 · 10 nights" },
          { label: "Detox shakes", value: "4–5 a day" },
          { label: "Massages", value: "5 on 10 nights" },
        ]}
        cta={book}
        secondary={waitlist}
        note="Spaces are limited and retreats sell out well in advance — waitlist members hear about new dates first."
      />

      <div id="included" className="scroll-mt-32">
        <InclusionList
          title="What's included"
          text="Everything you need for a deep, supported cleanse — from airport pick-up to break-fast."
          items={baliInclusions}
          tone="sand"
        />
      </div>

      <TwoLists
        id="for-you"
        title="Is it for you?"
        left={{
          title: "Who comes to us",
          text: "We believe everybody would benefit from a fasting detox at some point. Common pre-fast complaints:",
          items: complaints,
        }}
        right={{
          title: "What guests notice",
          text: "Each guest takes away their own unique experience. Common benefits include:",
          items: benefits,
        }}
      />

      <div id="program" className="scroll-mt-32">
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
      </div>

      <div id="stories" className="scroll-mt-32">
        <Testimonials
          tone="mist"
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
      </div>

      <div id="gallery" className="scroll-mt-32">
        <Gallery title="Life at the retreat" images={gallery} />
      </div>

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} />

      <CTABand
        title="Come home to yourself"
        text={next ? `Next retreat: ${next.label}. Spaces are limited.` : "New dates coming soon — join the waitlist to hear first."}
        cta={book}
        secondary={waitlist}
      />
    </>
  );
}
