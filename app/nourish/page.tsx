import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import VideoBlock from "@/components/sections/VideoBlock";
import FeatureGrid from "@/components/sections/FeatureGrid";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Nourish & Support",
  description: "Your Nourish & Support session: be seen, heard and held in space for 15 minutes, plus the Nourish & Support Bundle of 10 meditations.",
};

const BOOK = "https://natural-instinct-healing.mykajabi.com/nourish";

export default function NourishPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        eyebrow="15 minute session · 10 meditations"
        image="/images/2016/02/Bali-fasting-day-2.jpg"
        title="Nourish & support"
        text="Your Nourish & Support session, plus the Nourish & Support Bundle with 10 meditations between now and your call."
        ctas={[{ label: "Please nourish & support me", href: BOOK }]}
      />

      <FeatureGrid
        title="What if…"
        cols={3}
        tone="mist"
        items={[
          { title: "Be seen & heard", text: "What if you could experience a new level of connection and understanding?" },
          { title: "Feel understood", text: "What if someone witnessed you in a way you’ve never witnessed yourself?" },
          { title: "Be held in space", text: "What if you could be nourished and supported for 15 minutes?" },
        ]}
      />

      <VideoBlock
        title="Your session"
        text="Hear what a Nourish & Support session offers, then book your call."
        poster="/images/nourish/kate-video-poster.jpg"
        youtube="mEwzSZXeCbA"
        tone="earth"
      />

      <CTABand
        title="Be nourished & supported"
        text="Book your session and receive 10 meditations to enjoy before your call."
        cta={{ label: "Please nourish & support me", href: BOOK }}
        secondary={{ label: "Our services", href: "/services" }}
      />
    </>
  );
}
