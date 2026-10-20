import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import PageNav from "@/components/sections/PageNav";
import RetreatSummary from "@/components/sections/RetreatSummary";
import SplitFeature from "@/components/sections/SplitFeature";
import TwoLists from "@/components/sections/TwoLists";
import Timeline from "@/components/sections/Timeline";
import VideoBlock from "@/components/sections/VideoBlock";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
import Button from "@/components/ui/Button";
import { awards } from "@/lib/awards";
import { site } from "@/lib/site";
import { benefits, complaints } from "@/content/retreats";
import { spainDays, spainInclusions, spainFaq } from "@/content/spain";

export const metadata: Metadata = {
  title: "Spain Fasting Detox & Health Retreat",
  description:
    "Our Fasting Detox Health Retreats in Spain are hosted at the beautiful Spanish finca retreat 'Son Sion', on the Balearic island of Mallorca.",
};

const enquire = "/contact-us-enquiries";
const s = (f: string) => `/images/2019/04/${f}`;

const HERO = s("20-800x530-800x530.jpg");
const POSTER = s("2-Large-800x450.jpg");

/** The hero photo and video poster are already on the page, so they stay out of the gallery. */
const gallery = [
  { src: s("7-800x530.jpg"), alt: "Son Sion finca courtyard with cypress trees" },
  { src: "/images/2018/12/23-800x530.jpg", alt: "Son Sion finca and olive trees" },
  { src: s("17-800x530.jpg"), alt: "Garden terrace at Son Sion" },
  { src: s("4-Large-530x800.jpg"), alt: "Bougainvillea doorway" },
  { src: s("11-800x530.jpg"), alt: "Dining hall" },
  { src: s("14-800x530.jpg"), alt: "Olive tree and finca" },
  { src: s("12-800x530.jpg"), alt: "Lounge" },
  { src: "/images/2019/05/yoga.jpg", alt: "Yoga class on retreat" },
  { src: s("6-800x530.jpg"), alt: "Water feature" },
  { src: s("18-800x530.jpg"), alt: "Outdoor dining terrace" },
  { src: "/images/2018/12/15-800x530.jpg", alt: "Garden courtyard" },
  { src: "/images/2019/05/accomodation.jpg", alt: "Bedroom" },
];

export default function SpainRetreat() {
  const register = { label: "Register interest", href: enquire };
  const bookings = { label: "All bookings", href: "/bookings" };
  return (
    <>
      <PageHero
        size="full"
        image={HERO}
        eyebrow={{ label: "Retreats", href: "/retreats" }}
        title="Spain Fasting Detox Retreat"
        text="Cleanse your body, clear your mind and create your lifestyle — at a Mediterranean finca on the island of Mallorca."
        facts={[
          { label: "Program", value: "7 nights" },
          { label: "Where", value: "Mallorca, Spain" },
          { label: "From Palma airport", value: "30 min" },
        ]}
        ctas={[register, bookings]}
      />

      <PageNav
        label="Retreat sections"
        items={[
          { id: "overview", label: "Overview" },
          { id: "included", label: "Included" },
          { id: "for-you", label: "Is it for you?" },
          { id: "program", label: "Program" },
          { id: "gallery", label: "The finca" },
          { id: "stories", label: "Stories" },
          { id: "faq", label: "FAQ" },
        ]}
        cta={register}
      />

      <RetreatSummary
        title="Son Sion, Mallorca"
        text={[
          "A fasting detox is a way of loving and respecting your body — supporting it to do what it's naturally designed to do: heal itself.",
          "A finca on vast private land with a traditional Mediterranean garden, luxurious pool, yoga sala and beautifully finished bedrooms — just outside the picturesque village of Porreres.",
        ]}
        facts={[
          { label: "Venue", value: "Son Sion finca, Porreres" },
          { label: "From Palma airport", value: "Approx. 30 minutes" },
          { label: "Length", value: "7 nights" },
          { label: "Twin share", value: "15% discount" },
          { label: "Deposit", value: "25% · balance 30 days prior" },
          { label: "Clients supported", value: "1500+" },
        ]}
        cta={register}
        secondary={bookings}
        note="Register your interest for the next Mallorca retreat and receive our info brochure."
      />

      <VideoBlock
        title="A message from Kate Reardon"
        text="“If you are ready to feel better in every way possible, come to Mallorca and let my team and I guide you back to radiance.”"
        poster={POSTER}
        youtube="XM_GRVj6mNM"
        tone="earth"
      />

      <div id="included" className="scroll-mt-32">
        <InclusionList
          title="What's included"
          text="Fully guided by Kate and Pat Reardon with their team of qualified health practitioners."
          items={spainInclusions}
          tone="sand"
        />
      </div>

      <TwoLists
        id="for-you"
        title="Is it for you?"
        left={{
          title: "Who is it for?",
          text: "We believe everybody would benefit from a fasting detox at some point. Common pre-fast complaints:",
          items: complaints,
        }}
        right={{
          title: "The end results",
          text: "A holistic approach to physical, emotional and spiritual health. Common benefits include:",
          items: benefits,
        }}
      />

      <Timeline id="program" title="Example daily schedule" steps={spainDays} tone="paper" />

      <SplitFeature
        image="/images/2018/02/jane-alex-00906-3-e1517803819682.jpg"
        imageAlt="Alex O’Brien, nutritionist on our retreat team"
        position="center 25%"
        title="Team of experts"
        text="Since 2011 we've held 150+ retreats at our award-winning Bali centre. In Spain you're guided by:"
        bullets={[
          "Kate Reardon — Naturopathy & Nutritional Medicine, yoga teacher",
          "Pat Reardon — Work & lifestyle integration specialist",
          "Jane Holland — B. Health Science (Nutrition)",
          "Alex O’Brien — B. Health Science (Nutrition)",
          "Clare Boyd — Certified yoga teacher",
        ]}
        tone="sand"
      />

      <div id="gallery" className="scroll-mt-32">
        <Gallery title="The finca" tone="paper" images={gallery} />
      </div>

      <div id="stories" className="scroll-mt-32">
        <Testimonials
          tone="earth"
          items={[
            {
              quote: "This is the place to go if you want to do a serious results driven program. They have thought of everything… You are A++.",
              name: "Sandy Gallagher",
              meta: "CEO & President, Proctor Gallagher Institute, USA",
            },
            {
              quote: "After completing the 7 day fast I can honestly say I feel 110% better. I have my old energy back… and I feel so much clearer in my mind.",
              name: "Catherine Rose",
              meta: "Senior Mining Engineer BHP, Australia",
            },
            {
              quote: "By fasting, guided meditation, one on one sessions, classes, I found clarity, presence and a plan. I feel like I’ve been given a clean slate to start again.",
              name: "Jennifer Ciarlo",
              meta: "Financial Adviser, USA",
            },
            {
              quote: "An amazing group of health professionals with a true passion for creating healthy lifestyles.",
              name: "Katherine Maslen",
              meta: "Naturopath & Founding Director, Brisbane Natural Health",
            },
          ]}
        />
      </div>

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} />

      <div id="faq" className="scroll-mt-32">
        <FAQ
          title="Questions"
          items={spainFaq}
          tone="mist"
          aside={
            <div className="mt-6">
              <p className="text-earth/70">Curious? Call or WhatsApp Pat, Managing Director.</p>
              <div className="mt-5">
                <Button href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} variant="earth">
                  {site.phone}
                </Button>
              </div>
            </div>
          }
        />
      </div>

      <CTABand
        title="We're heading back to Spain"
        text="Register your interest for the next Mallorca retreat and receive our info brochure."
        cta={register}
        secondary={bookings}
      />
    </>
  );
}
