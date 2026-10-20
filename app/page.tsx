import PageHero from "@/components/sections/PageHero";
import Statement from "@/components/sections/Statement";
import StatsBand from "@/components/sections/StatsBand";
import RetreatScroller from "@/components/sections/RetreatScroller";
import SplitFeature from "@/components/sections/SplitFeature";
import VideoBlock from "@/components/sections/VideoBlock";
import Testimonials from "@/components/sections/Testimonials";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CardGrid from "@/components/sections/CardGrid";
import CTABand from "@/components/sections/CTABand";
import { awards } from "@/lib/awards";
import { site } from "@/lib/site";
import { featured } from "@/content/testimonials";

const FOUNDED = 2011;

// Re-evaluate daily so the "years" stat stays current.
export const revalidate = 86400;

export default function Home() {
  const years = new Date().getFullYear() - FOUNDED;
  return (
    <>
      <PageHero
        size="full"
        image="/images/2023/11/Tjumpuan-ridge-Ubud.jpg"
        title="Come back home to yourself"
        text="Award-winning fasting & detox retreats for body, mind and spirit — in Bali, Australia and Spain."
        ctas={[
          { label: "Explore retreats", href: "/retreats" },
          { label: "Book now", href: "/bookings" },
        ]}
      />

      <StatsBand
        stats={[
          { value: `${years}+`, label: "Years of retreats" },
          { value: "3", label: "Countries · Bali, Australia, Spain" },
          { value: "8+", label: "International awards" },
          { value: "2011", label: "Healing since" },
        ]}
      />

      <Statement
        text="We provide an intimate, nurturing and safe space for our retreats — sharing sustainable knowledge and tools that support your journey back home."
        cta={{ label: "Our story", href: "/about-us" }}
      />

      <RetreatScroller
        title="Retreats & programs"
        intro="Choose your path — in person on our retreat grounds, or from home."
        cards={[
          {
            title: "Bali Fasting Detox Retreats",
            meta: "Ubud · Signature",
            text: "Our award-winning signature retreat. A full body, mind and spirit transformation.",
            image: "/images/2016/02/Bali-fasting-day-1.jpg",
            href: "/bali-detox-retreat",
          },
          {
            title: "Australia Fasting Detox Retreats",
            meta: "Byron Bay",
            text: "Enchanting accommodation in secluded Byron Bay — a decade of healing on Australian shores.",
            image: "/images/2012/01/australia-detox-retreat-home-3-web.jpg",
            href: "/australia-fasting-detox-retreat",
          },
          {
            title: "Spain Fasting Detox Retreats",
            meta: "Mallorca",
            text: "Our detox program in a Mediterranean finca among olive groves and sunshine.",
            image: "/images/2019/04/2-Large-800x450.jpg",
            href: "/spainretreat",
          },
          {
            title: "Women's Healing Retreats",
            meta: "Led by Kate Reardon",
            text: "Become fully resourced from the inside out — living from worth, power, balance and overflow.",
            image: "/images/2024/03/yoke160316-24.jpg",
            href: "https://go.naturalinstincthealing.com/womens-healing-retreat",
          },
          {
            title: "Virtual Detox Retreats",
            meta: "At home",
            text: "One week for a lifetime of change. Your detox kit delivered, our program guiding you.",
            image: "/images/2020/04/detox-box.jpeg",
            href: site.external.virtual,
          },
        ]}
      />

      <SplitFeature
        image="/images/2020/05/shutterstock_311457725-scaled.jpg"
        imageAlt="Person meditating with mala beads"
        title="Lean In — the podcast"
        text="Join Kate, Pat and guests for discovery, laughter and deep healing. Every episode ends with ‘Your Space’ — a restorative moment of calm."
        cta={{ label: "Listen now", href: "/lean-in" }}
        tone="mist"
      />
      <SplitFeature
        image="/images/2013/07/Natural-Instinct-Healing-about.jpg"
        imageAlt="Guests in a workshop circle at the Bali retreat centre"
        title="Embodied education & private support"
        text="Real-time support toward Version 2.0 of yourself — a network of people and resources to lean on, mentally, emotionally and spiritually."
        cta={{ label: "Online resources", href: "/resources" }}
        secondary={{ label: "Services", href: "/services" }}
        reverse
        tone="earth"
      />

      <VideoBlock
        title="Retreat information video"
        text="A glimpse into our Bali detox, health & wellness retreat centre in Ubud — a unique space for healing and personal growth."
        poster="/images/2013/12/retreat-1-web.jpg"
        youtube="KfyFJmEO9lo"
        tone="paper"
      />

      <Testimonials
        items={featured.map((t) => ({ quote: t.quote, name: t.name, meta: t.meta, image: t.image }))}
      />

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} />

      <CardGrid
        title="Explore our sanctuary"
        tone="mist"
        cols={3}
        aspect="aspect-[4/3]"
        cards={[
          { title: "Bali Retreat Centre", text: "Hidden among Ubud's rice paddies.", image: "/images/2013/12/retreat-15-web.jpg", href: "/bali-retreat-centre" },
          { title: "Room Options", text: "Seven chakra-inspired spaces.", image: "/images/2013/10/Sahasrara-2-web.jpg", href: "/room-options" },
          { title: "Testimonials", text: "Real stories of transformation.", image: "/images/2016/02/bali-transformation-retreat-2.jpg", href: "/testimonials" },
        ]}
      />

      <CTABand
        image="/images/2012/01/optin-bottom-bg.jpg"
        title="Free 5 day detox challenge"
        text="Kick-start your health from home with our free guided challenge."
        cta={{ label: "Sign up here", href: "/5-day-detox-challenge" }}
      />
    </>
  );
}
