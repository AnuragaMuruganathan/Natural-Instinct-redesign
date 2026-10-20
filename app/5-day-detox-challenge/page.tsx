import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import SplitFeature from "@/components/sections/SplitFeature";
import CardGrid from "@/components/sections/CardGrid";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free 5 Day Detox Challenge",
  description:
    "A free 5 day video series designed by detox specialists to get your body back into balance and take your health from surviving to thriving.",
};

// The live page opens a PopupAlly opt-in whose form is not present in the page HTML,
// so sign-up requests go to the team by email rather than to a form that goes nowhere.
const signup = `mailto:${site.email}?subject=${encodeURIComponent("5 Day Detox Challenge sign-up")}&body=${encodeURIComponent(
  "Hi, please sign me up for the free 5 Day Detox Challenge video series.\n\nName:",
)}`;

export default function DetoxChallengePage() {
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2016/02/Bali-fasting-day-7.jpg"
        imageAlt="Cupped hands catching falling water"
        position="70% center"
        eyebrow="Free video series"
        title="5 day detox challenge"
        text="Challenge yourself to reach your full health potential, with our free detox video series."
        facts={[
          { label: "Length", value: "5 days of videos" },
          { label: "Designed by", value: "Detox specialists" },
          { label: "Cost", value: "Free, from home" },
        ]}
        ctas={[
          { label: "Take the challenge", href: signup },
          { label: "What's in the series", href: "#series" },
        ]}
      />

      <div id="series" className="scroll-mt-32">
        <SplitFeature
          image="/images/2016/02/Bali-fasting-day-4.jpg"
          imageAlt="Morning yoga class at the Bali retreat"
          title="Free detox video series"
          text="Ignite your mind, body and spirit and take your health from surviving to thriving. Five days of videos, designed by detox specialists to get your body back into balance."
          bullets={["5 day video series", "Designed by detox specialists", "Free, from home"]}
          cta={{ label: "Take the challenge now", href: signup }}
          tone="mist"
        />
      </div>

      <CardGrid
        title="Ready to go deeper?"
        cols={3}
        aspect="aspect-[4/3]"
        tone="paper"
        cards={[
          {
            title: "Virtual Detox Retreat",
            meta: "At home",
            text: "One week for a lifetime of change, with your detox kit delivered.",
            image: "/images/2020/04/detox-box.jpeg",
            href: site.external.virtual,
          },
          {
            title: "Bali Fasting Detox Retreat",
            meta: "Ubud · Signature",
            text: "Our award-winning signature retreat for body, mind and spirit.",
            image: "/images/2016/02/Bali-fasting-day-1.jpg",
            href: "/bali-detox-retreat",
          },
          {
            title: "Superfood Cleanse",
            meta: "Ubud · 7 or 10 nights",
            text: "A gentler cleanse of superfood smoothies, juices and raw soups.",
            image: "/images/2016/02/bali-superfood-retreat-home.jpg",
            href: "/superfood-cleanse",
          },
        ]}
      />
    </>
  );
}
