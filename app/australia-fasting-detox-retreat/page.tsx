import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import SplitFeature from "@/components/sections/SplitFeature";
import VideoBlock from "@/components/sections/VideoBlock";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
import DaySchedule, { type Day } from "@/components/pages/retreats/DaySchedule";
import FactList from "@/components/pages/retreats/FactList";
import { links, benefits, complaints, nextDate } from "@/content/retreats";

export const metadata: Metadata = {
  title: "Australia Fasting Detox and Health Retreat",
  description:
    "Our Fasting Detox Health Retreat in Australia, hosted at Gymea Eco Retreat at the base of majestic Mt Warning in Northern NSW.",
};

const inclusions = [
  "Pre-cleanse support and dietary plan before arriving",
  "Accommodation for the length of the retreat",
  "Constant on-site guidance from trained professionals",
  "Orientation with personalised health and physical assessment",
  "Welcome pack & educational workbook, recipes and refresher sprays",
  "All fresh juices, coconut water, broth soup and herbal teas",
  "Practitioner-only herbs, minerals, vitamins and probiotics",
  "Liver flush drink and supporting supplements",
  "Daily guided exercise: yoga, water therapy, walks, ecstatic dance",
  "2 × one-hour massages tailored to the detox",
  "3 × one-hour steam, sauna, hydrotherapy spa and plunge pool sessions",
  "Workshops: nutrition, food as medicine, conscious cleansing, emotional clearing, hormonal balance",
  "Enema colon cleansing kit",
  "Guided meditations",
];

const days: Day[] = [
  { day: "Day 1", title: "Arrive & settle", text: "Gentle yoga, a digestive-system workshop, massage or spa, guided meditation and an evening documentary." },
  { day: "Day 2", title: "Slow down", text: "Slowing the body down and getting familiar with the daily detox process." },
  { day: "Day 3", title: "Working with the organs", text: "A light mat class, private sessions, massages and spa, then a documentary on the big screen." },
  { day: "Day 4", title: "Nutrition", text: "Yoga, a nutrition workshop and deeper private sessions; poolside time and an evening guided meditation." },
  { day: "Day 5", title: "Bush walk", text: "A walk on Gymea's private trails, then private sessions, massages and an inspirational documentary." },
  { day: "Day 6", title: "Ocean day", text: "Weather permitting, a Northern NSW beach walk and swim, then spa and the Conscious Cleansing workshop." },
  { day: "Day 7", title: "Liver flush & fire", text: "Deeper yoga, a post-retreat workshop with food Q&A, the liver flush drink and a closing fire ceremony." },
  { day: "Day 8", title: "Break-fast", text: "Breaking-fast around 9am, reflecting together and finishing at approx. 10–11am." },
];

// Next dates are computed against "now"; re-evaluate daily so past dates drop off.
export const revalidate = 86400;

export default function AustraliaRetreat() {
  const next = nextDate("australia");
  const book = next?.book
    ? { label: `Book ${next.short} retreat`, href: next.book }
    : { label: "Join the waitlist", href: links.ausWaitlist };
  return (
    <>
      <PageHero
        size="tall"
        image="/images/2019/01/123_0850_Gymea_Retreat_Magnesium_Pool.jpg"
        title="Australia Fasting Detox Retreat"
        text="Seven nights at Gymea Eco Retreat, at the base of majestic Mt Warning in Northern NSW. Unwind, reset your nervous system and get your mojo back."
        ctas={next?.book ? [book, { label: "Join the waitlist", href: links.ausWaitlist }] : [book, { label: "All bookings", href: "/bookings" }]}
      />

      <StatsBand
        stats={[
          { value: "7", label: "Nights" },
          { value: "AU$4685", label: "Twin share" },
          { value: "AU$5245", label: "Single occupancy" },
          { value: "NSW", label: "Northern Rivers" },
        ]}
      />

      <SplitFeature
        image="/images/2016/02/australia-detox-retreat-home-3-web.jpg"
        imageAlt="Gymea Eco Retreat pool and rainforest"
        title="Our Aussie retreat home"
        text="Gymea Eco Retreat & Day Spa is a sustainable sanctuary devoted to rejuvenation and healing. Same program and life force as our Bali retreats — with our own Aussie stamp of eccentricity."
        cta={next?.book ? { label: "Book now", href: next.book } : { label: "Join waitlist", href: links.ausWaitlist }}
        secondary={next?.book ? { label: "Join waitlist", href: links.ausWaitlist } : { label: "All bookings", href: "/bookings" }}
        tone="paper"
      >
        <FactList
          rows={[
            { label: "Dates", value: next ? next.label : "New dates coming soon — join the waitlist" },
            { label: "Single occupancy", value: "AU$5245" },
            { label: "Twin share", value: "AU$4685" },
            { label: "Venue", value: "Gymea Eco Retreat, Mt Warning" },
          ]}
        />
      </SplitFeature>

      <InclusionList
        title="What's included"
        text="Herbs and supplements pull toxins out via the body's elimination pathways, with 4–5 detox shakes daily."
        items={inclusions}
        tone="sand"
        cta={next?.book ? { label: "Book now", href: next.book } : { label: "Join waitlist", href: links.ausWaitlist }}
        secondary={{ label: "All bookings", href: "/bookings" }}
      />

      <SplitFeature
        image="/images/2016/02/Bali-fasting-day-7.jpg"
        imageAlt="Hands in clear water"
        title="The health benefits"
        text="Common benefits from the program include:"
        bullets={benefits}
        tone="earth"
        reverse
      />
      <SplitFeature
        image="/images/2020/03/support.jpg"
        imageAlt="Hands holding a cup of herbal tea"
        title="Who is it for?"
        text="Common pre-fast health complaints include:"
        bullets={complaints}
        tone="mist"
      />

      <VideoBlock
        title="Hear from our guests"
        text="Real stories from our Australian fasting detox retreats."
        poster="/images/2020/05/shutterstock_311457725-scaled.jpg"
        youtube="pQZ4WXkMJrU"
        tone="mist"
      />

      <DaySchedule title="Your 7‑night program" days={days} cols={4} tone="paper" />

      <Testimonials
        tone="earth"
        items={[
          {
            quote:
              "The detox fasting retreat was well beyond anything I expected… Kate and Clare are wonderful at holding space for people and creating an environment of deep care, respect, safety and love.",
            name: "Retreat guest",
            meta: "February 2025 · Australian Fasting Detox Retreat",
          },
          {
            quote:
              "I have shifted health issues and, unexpectedly, emotional blocks… The process is gentle and nurturing and I feel the best I have felt since I was a kid.",
            name: "Retreat guest",
            meta: "May 2021 · Fasting Detox Retreat",
          },
          {
            quote:
              "The results were amazing, weight loss 4.7kg, glowing skin, no fluid retention or bloating… The tools and information will give me a long healthy life. I will return!",
            name: "Leisha Somers",
            meta: "Finance/Administration, Australia",
          },
          {
            quote:
              "The one week I invested with NIH will give me a lifelong change to my attitude towards my health and wellbeing.",
            name: "Brook Valentine",
            meta: "Teacher Assistant, Australia",
          },
        ]}
      />

      <CTABand
        image="/images/2019/01/123_0850_Gymea_Retreat_Magnesium_Pool.jpg"
        title="Can't make the dates?"
        text="Join the waitlist to be first to know — Australian retreats often sell out well in advance."
        cta={{ label: "Join waitlist", href: links.ausWaitlist }}
        secondary={{ label: "All bookings", href: "/bookings" }}
      />
    </>
  );
}
