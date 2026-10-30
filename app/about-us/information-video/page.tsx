import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import VideoBlock from "@/components/sections/VideoBlock";
import SplitFeature from "@/components/sections/SplitFeature";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Retreat Information Video",
  description:
    "Our promo info video filmed at our private retreat centre in Ubud, Bali — a synergy of our vision for a healthy lifestyle movement. Enjoy!",
};

export default function InformationVideoPage() {
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2013/12/retreat-17-web.jpg"
        imageAlt="Balinese joglo in the retreat centre garden"
        title="Retreat information video"
        text="Filmed at our private retreat centre in Ubud, Bali — our vision for a healthy lifestyle movement."
      />

      <VideoBlock
        title="Take a look inside"
        text="Our health, fasting, detox, raw food and yoga retreats in Bali and Australia. Enjoy — and share it with friends, family and strangers alike."
        poster="/images/2013/12/retreat-1-web.jpg"
        youtube="KfyFJmEO9lo"
        tone="paper"
      />

      <SplitFeature
        image="/images/2013/12/retreat-3-web.jpg"
        imageAlt="Pool and gardens at the Bali retreat centre"
        title="Our Bali retreat centre"
        text="A private sanctuary hidden among the rice paddies of Ubud — seven chakra-inspired rooms, pool, gardens and healing spaces."
        cta={{ label: "See the centre", href: "/bali-retreat-centre" }}
        secondary={{ label: "Room options", href: "/room-options" }}
        tone="mist"
      />

      <CTABand
        image="/images/2016/02/Bali-fasting-day-5.jpg"
        title="Ready for your own experience?"
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Video testimonials", href: "/testimonials" }}
      />
    </>
  );
}
