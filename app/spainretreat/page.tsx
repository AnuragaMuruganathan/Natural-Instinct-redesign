import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import SplitFeature from "@/components/sections/SplitFeature";
import Statement from "@/components/sections/Statement";
import VideoBlock from "@/components/sections/VideoBlock";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CTABand from "@/components/sections/CTABand";
import InclusionList from "@/components/pages/retreats/InclusionList";
import DaySchedule from "@/components/pages/retreats/DaySchedule";
import FactList from "@/components/pages/retreats/FactList";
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

/** Photos used in the hero, sections, video poster and CTA — kept out of the gallery. */
const SECTION_IMAGES = [
  s("20-800x530-800x530.jpg"),
  s("7-800x530.jpg"),
  s("2-Large-800x450.jpg"),
  s("17-800x530.jpg"),
  s("14-800x530.jpg"),
  "/images/2019/05/yoga.jpg",
];

export default function SpainRetreat() {
  return (
    <>
      <PageHero
        size="full"
        image={s("20-800x530-800x530.jpg")}
        title="Spain Fasting Detox Retreat"
        text="Cleanse your body, clear your mind and create your lifestyle — at a Mediterranean finca on the island of Mallorca."
        ctas={[
          { label: "Register interest", href: enquire },
          { label: "All bookings", href: "/bookings" },
        ]}
      />

      <StatsBand
        stats={[
          { value: "7", label: "Nights at Son Sion" },
          { value: "30 min", label: "From Palma airport" },
          { value: "1500+", label: "Clients supported" },
          { value: "15%", label: "Twin share discount" },
        ]}
      />

      <Statement text="A fasting detox is a way of loving and respecting your body — supporting it to do what it's naturally designed to do: heal itself." />

      <SplitFeature
        image={s("7-800x530.jpg")}
        imageAlt="Son Sion finca courtyard with cypress trees"
        title="Son Sion, Mallorca"
        text="A finca on vast private land with a traditional Mediterranean garden, luxurious pool, yoga sala and beautifully finished bedrooms — just outside the picturesque village of Porreres."
        tone="paper"
      >
        <FactList
          rows={[
            { label: "Venue", value: "Son Sion finca, Porreres" },
            { label: "From Palma airport", value: "Approx. 30 minutes" },
            { label: "Length", value: "7 nights" },
            { label: "Deposit", value: "25% · balance 30 days prior" },
          ]}
        />
      </SplitFeature>

      <VideoBlock
        title="A message from Kate Reardon"
        text="“If you are ready to feel better in every way possible, come to Mallorca and let my team and I guide you back to radiance.”"
        poster={s("2-Large-800x450.jpg")}
        youtube="XM_GRVj6mNM"
        tone="earth"
      />

      <InclusionList
        title="What's included"
        text="Fully guided by Kate and Pat Reardon with their team of qualified health practitioners."
        items={spainInclusions}
        tone="sand"
        cta={{ label: "Register interest", href: enquire }}
      />

      <SplitFeature
        image={s("17-800x530.jpg")}
        imageAlt="Garden terrace at Son Sion"
        title="The end results"
        text="A holistic approach to physical, emotional and spiritual health. Common benefits include:"
        bullets={benefits}
        tone="earth"
        reverse
      />
      <SplitFeature
        image="/images/2019/05/yoga.jpg"
        imageAlt="Yoga class on retreat"
        title="Who is it for?"
        text="We believe everybody would benefit from a fasting detox at some point. Common pre-fast complaints:"
        bullets={complaints}
        tone="mist"
      />

      <DaySchedule title="Example daily schedule" days={spainDays} cols={4} tone="paper" />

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

      <Gallery
        title="The finca"
        tone="paper"
        images={[
          { src: "/images/2018/12/23-800x530.jpg", alt: "Son Sion finca and olive trees" },
          { src: s("2-Large-800x450.jpg"), alt: "Pool and palms" },
          { src: s("4-Large-530x800.jpg"), alt: "Bougainvillea doorway" },
          { src: s("11-800x530.jpg"), alt: "Dining hall" },
          { src: s("14-800x530.jpg"), alt: "Olive tree and finca" },
          { src: s("12-800x530.jpg"), alt: "Lounge" },
          { src: s("6-800x530.jpg"), alt: "Water feature" },
          { src: s("18-800x530.jpg"), alt: "Outdoor dining terrace" },
          { src: "/images/2018/12/15-800x530.jpg", alt: "Garden courtyard" },
          { src: "/images/2019/05/accomodation.jpg", alt: "Bedroom" },
          { src: s("20-800x530-800x530.jpg"), alt: "Pool terrace" },
        ].filter((g) => !SECTION_IMAGES.includes(g.src))}
      />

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

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} />

      <CTABand
        image={s("14-800x530.jpg")}
        title="We're heading back to Spain"
        text="Register your interest for the next Mallorca retreat and receive our info brochure."
        cta={{ label: "Register interest", href: enquire }}
        secondary={{ label: "All bookings", href: "/bookings" }}
      />
    </>
  );
}
