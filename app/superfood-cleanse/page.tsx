import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import SplitFeature from "@/components/sections/SplitFeature";
import Testimonials from "@/components/sections/Testimonials";
import DaySchedule, { type Day } from "@/components/pages/retreats/DaySchedule";
import InclusionList from "@/components/pages/retreats/InclusionList";
import BrochureForm from "@/components/pages/rooms/BrochureForm";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Bali Feel aLIVE Superfood Cleanse",
  description:
    "Our Feel aLIVE Superfood Cleanse is formulated to give your body the vitamins and minerals to sustain it, whilst giving your digestive system a rest.",
};

const days: Day[] = [
  { day: "Day 1", title: "Arrivals & orientation", text: "Arrivals through the day, intake consultations from midday, massages, then a group orientation in the late afternoon." },
  { day: "Day 2", title: "Yoga & digestion", text: "Gentle yoga, a digestive-system workshop, guided meditation and an evening documentary. Getting familiar with the daily detox process." },
  { day: "Day 3", title: "Rice paddies & spa", text: "A rice paddy walk, then a spa visit for steams, saunas and hot/cold dipping pools, followed by a massage." },
  { day: "Day 4", title: "Nutrition", text: "Yoga and a nutrition workshop. Private sessions usually begin; free time to wander into town or laze poolside." },
  { day: "Day 5", title: "Sunrise bike tour", text: "A sunrise bike tour through villages and rice paddies (95% downhill), meditation, then the Conscious Cleansing workshop." },
  { day: "Day 6", title: "Open day", text: "Yoga, then an open day for beauty care in town or relaxing in the retreat space, and a check-in on your goals." },
  { day: "Day 7", title: "Water purification", text: "Water therapy or stretching, then a water purification ceremony with a Balinese High Priestess, and a massage." },
  { day: "Day 8", title: "Raw food kitchen", text: "A deeper yoga class, a private session and the Raw Food Kitchen Class, with movie night in the evening." },
  { day: "Day 9", title: "Spa return", text: "Guest’s choice of exercise, then back to the spa for steam, sauna and pools, and an afternoon of massages." },
  { day: "Day 10", title: "Final yoga & liver flush", text: "The final yoga class, optional extra private sessions or a colonic, and preparation for the evening liver flush." },
  { day: "Day 11", title: "Break-fast", text: "Celebrating the experience: breaking-fast at around 9am, sharing, and finishing at approx. 10–11am." },
];

export default function SuperfoodCleansePage() {
  return (
    <>
      <PageHero
        size="tall"
        image="/images/2016/02/Bali-fasting-day-8.jpg"
        title="Superfood Cleanse"
        text="Our Bali ‘Feel aLIVE’ retreat: delicious superfood and raw liquid meals that sustain your body while your digestive system rests."
        ctas={[
          { label: "Request a brochure", href: "#book-now" },
          { label: "Book now", href: "/bookings" },
        ]}
      />

      <StatsBand
        tone="earth"
        stats={[
          { value: "US$1,994–3,600", label: "Price, by room option" },
          { value: "7 or 10", label: "Night retreat options" },
        ]}
      />

      <SplitFeature
        image="/images/2016/02/bali-superfood-retreat-home.jpg"
        imageAlt="Fresh limes and a herbal elixir"
        title="Clean inside, glow outside"
        text="Smoothies, fresh coconut water, raw alkalising soups, elixirs, juices and herbal teas alkalise your body and clear toxins from the liver, kidneys and lymphatic system. Treating the cause, not the symptoms."
        tone="paper"
      />

      <InclusionList
        title="The results"
        text="What a gentle superfood cleanse sets out to do for your body:"
        items={[
          "Alkalise your blood",
          "Increase energy",
          "Decrease inflammation",
          "Decrease toxic load",
          "Open the eliminatory channels, to cleanse the tissues and organs",
          "Increase cellular oxygen",
          "Stabilise blood sugar",
          "Support enzyme production",
        ]}
        tone="mist"
      />

      <SplitFeature
        image="/images/2016/02/Bali-fasting-day-6.jpg"
        imageAlt="A guest receiving a massage at the retreat"
        title="Supported by"
        bullets={[
          "Colonics and enemas (optional), to remove toxins from the digestive tract",
          "Steam baths and saunas, to release toxins via the skin and lymph",
          "Dry skin brushing and massage, for circulation and lymphatic drainage",
          "Gentle exercise, for circulation, drainage and weight loss",
        ]}
        reverse
        tone="sand"
      />

      <Testimonials
        tone="paper"
        items={[
          {
            quote:
              "I haven’t been very kind to my body over the years. My time at Natural Instinct Healing I feel I corrected a lot of my wrong doings to my body and has given me some habits to improve my health into the future.",
            name: "Patrick Herde",
            meta: "Grazier, Australia",
          },
          {
            quote:
              "The biggest thing for me was the tools I received during my stay and then being able to implement them into my life which has resulted in an overall 10kg weight loss…",
            name: "Jennifer Knight",
            meta: "Contracts Advisor Manager, Australia",
          },
        ]}
      />

      <SplitFeature
        image="/images/2012/01/home-bali-superfood-retreat-web.jpg"
        imageAlt="Fresh carrots, lemons and avocado"
        title="Who is it for?"
        text="A gentler cleanse, with toxins released at a slower rate and fewer symptoms. A healthy holiday that nourishes body, mind, heart and spirit."
        bullets={[
          "Ideal if you can’t commit to a 10-day retreat",
          "A pre-cleanse before our fasting detox retreats",
          "Pre- and post-fast in the 14 Day Total Transformation package",
        ]}
        tone="mist"
      />

      <InclusionList
        title="What’s included"
        items={[
          "Pre-cleanse support and information before you arrive",
          "Airport transfers and your room for the retreat",
          "All liquid foods: broth soups, superfood smoothies, elixirs and juices",
          "Workshops: nutrition, food as medicine, conscious cleansing, emotional clearing, hormones and weight loss",
        ]}
        tone="sand"
        cta={{ label: "Book now", href: "/bookings" }}
        secondary={{ label: "Request a brochure", href: "#book-now" }}
      />

      <DaySchedule title="Example daily schedule" intro="Subject to change." days={days} cols={4} tone="paper" />

      <BrochureForm
        title="Request a retreat brochure"
        text="Leave your details and we’ll send our info brochure: daily schedule, pricing, inclusions and more."
        image="/images/2016/02/Bali-fasting-day-2.jpg"
      />

      <CTABand
        image="/images/2016/02/Bali-fasting-day-1.jpg"
        title="Ready to cleanse?"
        text="Choose your dates and room, and book online."
        cta={{ label: "Book now", href: "/bookings" }}
        secondary={{ label: "Room options", href: "/room-options" }}
      />
    </>
  );
}
