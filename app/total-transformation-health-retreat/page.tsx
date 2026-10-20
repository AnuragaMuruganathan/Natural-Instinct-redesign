import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import SplitFeature from "@/components/sections/SplitFeature";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";
import DaySchedule, { type Day } from "@/components/pages/retreats/DaySchedule";
import InclusionList from "@/components/pages/retreats/InclusionList";

export const metadata: Metadata = {
  title: "Bali 'Total Transformation' Health, Detox & Fasting Retreat",
  description:
    "The \"Rolls Royce\" of fasting, detox and healthy food experiences: our Total Transformation program in Bali.",
};

const days: Day[] = [
  { day: "Day 1", title: "Arrive", text: "Intake consultations from midday, settling massages and a group orientation late afternoon." },
  { day: "Day 2", title: "Pre-fast cleanse", text: "Gentle yoga, smoothies, steam & sauna and light liquid soups. Slow. Down. Bliss." },
  { day: "Day 3", title: "Fasting begins", text: "Yoga, meeting the 10-night guests, massages, infrared sauna and a deep dive into the fasting process." },
  { day: "Days 4–12", title: "The ten-day fast", text: "Yoga, workshops, spa days, sunrise bike tour, water purification ceremony, raw kitchen class and the liver flush." },
  { day: "Day 13", title: "Break-fast", text: "Breaking-fast around 10am, reflecting together — then mindfully easing back into food." },
];

export default function TotalTransformation() {
  return (
    <>
      <PageHero
        size="tall"
        image="/images/2016/02/bali-transformation-retreat-home.jpg"
        position="center 30%"
        title="Bali Total Transformation"
        text="The “Rolls Royce” of fasting, detox and healthy food experiences: a pre-fast superfood cleanse followed by our ten-day fast."
        ctas={[
          { label: "Enquire now", href: "/contact-us-enquiries" },
          { label: "All programs", href: "/retreats" },
        ]}
      />

      <StatsBand
        stats={[
          { value: "12", label: "Nights" },
          { value: "2", label: "Pre-fast cleanse days" },
          { value: "10", label: "Day juice fast" },
        ]}
      />

      <SplitFeature
        image="/images/2016/02/Bali-fasting-day-2.jpg"
        imageAlt="Group circle in the retreat garden"
        title="Rest, repair, renew"
        text="Two days of the alkaline Feel aLIVE Super Food Cleanse ease you in; ten days of juice fasting go deep; organic live foods and Ubud's healthy cafés bring you gently back."
        bullets={["Yoga & meditation", "Steam & sauna", "Colon cleansing", "Balinese water ceremony", "Healing treatments", "Practical workshops"]}
        tone="paper"
      />

      <FeatureGrid
        title="Who is it for?"
        tone="earth"
        cols={4}
        items={[
          { title: "Burnout", text: "If you're suffering the effects of burnout, this program is for you." },
          { title: "After a fast", text: "Re-introduce food in a supportive space, away from daily pressures." },
          { title: "Healthy living", text: "Overwhelmed by information? Let us take the stress out of change." },
          { title: "Recovery", text: "Recovering from illness, surgery or severe emotional stress." },
        ]}
      />

      <InclusionList
        title="What's included"
        items={[
          "Pre-cleanse support and information",
          "Airport transfers",
          "12 nights accommodation",
          "All inclusions of the 2-night Feel aLIVE Super Food Cleanse and 10-night fasting detox",
          "Workshops: nutrition, food as medicine, conscious cleansing, emotional clearing, hormonal balance, weight loss",
        ]}
        cta={{ label: "Enquire now", href: "/contact-us-enquiries" }}
        secondary={{ label: "Fasting detox details", href: "/bali-detox-retreat" }}
        tone="sand"
      />

      <DaySchedule
        title="Your 13‑day journey"
        days={days}
        cols={3}
        tone="mist"
        cta={{ label: "Request a brochure", text: "Schedule, pricing & inclusions", href: "/contact-us-enquiries" }}
      />

      <Testimonials
        tone="paper"
        items={[
          {
            quote: "Your integrity and passion are reflected in your comprehensive approach to covering every single possibility and need my body needed during such an extraordinary experience.",
            name: "Jeanette Hindmarsh",
            meta: "Psychologist, Australia",
          },
          {
            quote: "This is the best gift that you could give yourself and your mind, body, and soul will thank you for it… Kate and Pat go ‘above and beyond’.",
            name: "Sally Godfrey",
            meta: "Ceramicist, Australia",
          },
        ]}
      />

      <CTABand
        image="/images/2013/12/retreat-15-web.jpg"
        title="Begin your transformation"
        text="Request our retreat brochure for the full schedule and pricing."
        cta={{ label: "Enquire now", href: "/contact-us-enquiries" }}
        secondary={{ label: "Bookings", href: "/bookings" }}
      />
    </>
  );
}
