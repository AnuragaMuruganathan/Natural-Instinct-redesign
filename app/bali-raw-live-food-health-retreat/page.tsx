import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import SplitFeature from "@/components/sections/SplitFeature";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
import DaySchedule, { type Day } from "@/components/pages/retreats/DaySchedule";

export const metadata: Metadata = {
  title: "Bali Raw Live Food Health Retreat",
  description:
    "Our Simply Raw program focuses on cleansing and detoxing the physical, emotional, mental and spiritual body through following a raw food diet.",
};

const days: Day[] = [
  { day: "Day 1", title: "Arrive & settle", text: "Gentle yoga, a digestive-system workshop, guided meditation and an evening documentary." },
  { day: "Day 2", title: "Slow down", text: "Slowing the body down and getting familiar with the daily cleanse." },
  { day: "Day 3", title: "Rice paddies & spa", text: "A rice paddy walk, then steams, saunas and hot/cold dipping pools, and a massage." },
  { day: "Day 4", title: "Nutrition", text: "Yoga, a nutrition workshop and private sessions; free time in town or poolside." },
  { day: "Day 5", title: "Sunrise bike tour", text: "Villages and rice paddies (95% downhill), then meditation and Conscious Cleansing." },
  { day: "Day 6", title: "Reflect", text: "Yoga, then an open day for beauty care in town or relaxing at the retreat." },
  { day: "Day 7", title: "Water purification", text: "Water therapy, then a purification ceremony with a Balinese High Priestess." },
  { day: "Day 8", title: "Celebrate", text: "Breakfast around 9am, sharing the experience and finishing at approx. 10–11am." },
];

export default function RawFoodRetreat() {
  return (
    <>
      <PageHero
        size="tall"
        image="/images/2012/01/home-bali-superfood-retreat-web.jpg"
        title="Bali raw live food retreat"
        text="Simply Raw: cleanse body, mind and spirit while eating food in its original state, as nature intended."
        ctas={[
          { label: "Enquire now", href: "/contact-us-enquiries" },
          { label: "All programs", href: "/retreats" },
        ]}
      />

      <StatsBand
        tone="leaf"
        stats={[
          { value: "7", label: "Nights in Bali" },
          { value: "US$2,450–3,010", label: "By room option" },
        ]}
      />

      <SplitFeature
        image="/images/2016/02/Bali-fasting-day-8.jpg"
        imageAlt="Raw food bliss balls"
        title="Food as medicine"
        text="Raw food rests the body while encouraging tissue detoxification and cellular renewal. Its natural enzymes aid digestion; superfood smoothies and juices boost antioxidants and immunity."
        bullets={["Increased energy & vitality", "Healthy digestion", "Hormone & nervous system support", "Delicious, inspiring recipes"]}
        tone="paper"
      />

      <SplitFeature
        image="/images/2012/01/bali-superfood-retreat-home.jpg"
        imageAlt="Fresh limes and oil"
        title="Who is it for?"
        text="Anyone ready to refresh tired ideas about ‘boring raw food’ — and anyone experiencing:"
        bullets={[
          "Digestive complaints (IBS, bloating, constipation)",
          "Stress",
          "Overweight & sluggish metabolism",
          "Skin conditions",
          "Hormonal imbalances",
          "Poor immune system",
          "Tiredness and lethargy",
          "Overindulgence",
          "Blood sugar imbalances",
          "Allergies and food intolerances",
          "Depression or anxiety",
          "Too much acid (gout, candida, UTIs)",
        ]}
        tone="earth"
        reverse
      />

      <InclusionList
        title="What's included"
        items={[
          "Pre-cleanse support and dietary information",
          "Airport pick up and transfers",
          "Accommodation and full use of retreat facilities",
          "On-site guidance from trained professionals",
          "Orientation with personalised health assessment",
          "Welcome pack with everything you need",
          "Educational workbook with recipes to take home",
          "All fresh organic raw meals, smoothies, juices and treats",
          "Practitioner-only herbs, minerals, vitamins and probiotics",
          "Daily guided exercise: yoga, walks, water therapy",
          "Daily meditation",
          "Workshops: raw & living food kitchen classes, food as medicine, conscious cleansing",
          "Massages every second day",
          "Steam, sauna, hot and cold dipping pool excursion(s)",
        ]}
        tone="sand"
        cta={{ label: "Enquire now", href: "/contact-us-enquiries" }}
      />

      <DaySchedule title="Example daily schedule" days={days} cols={4} tone="mist" />

      <Testimonials
        tone="paper"
        items={[
          {
            quote: "The support was exceptional. The RAW food was incredible and inspiring… You truly get transformed and you feel lighter, engaged, healthier and loved!",
            name: "Mary Traikovski Hampson",
            meta: "Accountant, Canada",
          },
          {
            quote: "I came with no expectations, but with a need to rest, recoup, and revive. Every aspect of my experience was fabulous… Don’t over think it… Just do it!",
            name: "Gabrielle Bibby",
            meta: "Management Consultant, Australia",
          },
        ]}
      />

      <CTABand
        image="/images/2013/12/retreat-1-web.jpg"
        title="Request a retreat brochure"
        text="We'll send the daily schedule, pricing and inclusions."
        cta={{ label: "Enquire now", href: "/contact-us-enquiries" }}
        secondary={{ label: "Bookings", href: "/bookings" }}
      />
    </>
  );
}
