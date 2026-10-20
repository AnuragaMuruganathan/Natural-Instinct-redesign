import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import PageNav from "@/components/sections/PageNav";
import RetreatSummary from "@/components/sections/RetreatSummary";
import TwoLists from "@/components/sections/TwoLists";
import Timeline, { type Step } from "@/components/sections/Timeline";
import VideoBlock from "@/components/sections/VideoBlock";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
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

const days: Step[] = [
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
  const secondary = next?.book ? { label: "Join the waitlist", href: links.ausWaitlist } : { label: "All bookings", href: "/bookings" };
  return (
    <>
      <PageHero
        size="tall"
        image="/images/2019/01/123_0850_Gymea_Retreat_Magnesium_Pool.jpg"
        eyebrow={{ label: "Retreats", href: "/retreats" }}
        title="Australia Fasting Detox Retreat"
        text="Seven nights at Gymea Eco Retreat, at the base of majestic Mt Warning in Northern NSW. Unwind, reset your nervous system and get your mojo back."
        facts={[
          { label: "Next retreat", value: next ? next.label : "Dates coming soon" },
          { label: "Program", value: "7 nights" },
          { label: "Where", value: "Northern NSW" },
        ]}
        ctas={[book, secondary]}
      />

      <PageNav
        label="Retreat sections"
        items={[
          { id: "overview", label: "Overview" },
          { id: "included", label: "Included" },
          { id: "for-you", label: "Is it for you?" },
          { id: "program", label: "Program" },
          { id: "stories", label: "Stories" },
        ]}
        cta={book}
      />

      <RetreatSummary
        title="Our Aussie retreat home"
        text="Gymea Eco Retreat & Day Spa is a sustainable sanctuary devoted to rejuvenation and healing. Same program and life force as our Bali retreats — with our own Aussie stamp of eccentricity."
        facts={[
          { label: "Venue", value: "Gymea Eco Retreat, Mt Warning" },
          { label: "Dates", value: next ? next.label : "Coming soon" },
          { label: "Program", value: "7 nights" },
          { label: "Twin share", value: "AU$4685" },
          { label: "Single occupancy", value: "AU$5245" },
          { label: "Region", value: "Northern Rivers, NSW" },
        ]}
        cta={book}
        secondary={secondary}
        note={
          next
            ? "Australian retreats often sell out well in advance — join the waitlist to be first to know."
            : "New dates coming soon — join the waitlist to be first to know."
        }
      />

      <div id="included" className="scroll-mt-32">
        <InclusionList
          title="What's included"
          text="Herbs and supplements pull toxins out via the body's elimination pathways, with 4–5 detox shakes daily."
          items={inclusions}
          tone="sand"
        />
      </div>

      <TwoLists
        id="for-you"
        title="Is it for you?"
        left={{ title: "Who is it for?", text: "Common pre-fast health complaints include:", items: complaints }}
        right={{ title: "The health benefits", text: "Common benefits from the program include:", items: benefits }}
      />

      <VideoBlock
        title="Hear from our guests"
        text="Real stories from our Australian fasting detox retreats."
        poster="/images/2020/05/shutterstock_311457725-scaled.jpg"
        youtube="pQZ4WXkMJrU"
        tone="mist"
      />

      <Timeline id="program" title="Your 7‑night program" steps={days} tone="paper" />

      <div id="stories" className="scroll-mt-32">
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
      </div>

      <CTABand
        title="Can't make the dates?"
        text="Join the waitlist to be first to know — Australian retreats often sell out well in advance."
        cta={{ label: "Join waitlist", href: links.ausWaitlist }}
        secondary={{ label: "All bookings", href: "/bookings" }}
      />
    </>
  );
}
