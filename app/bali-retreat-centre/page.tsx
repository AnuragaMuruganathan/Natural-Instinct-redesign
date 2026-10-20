import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Statement from "@/components/sections/Statement";
import SplitFeature from "@/components/sections/SplitFeature";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Gallery from "@/components/sections/Gallery";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Bali Retreat Centre",
  description:
    "Natural Instinct Healing’s secluded detox retreat centre in central Ubud is a space for health, healing, transformation, relaxation and personal growth.",
};

const HERO = "/images/2013/12/retreat-1-web.jpg";
/** Photos already used in the page's hero and split sections — kept out of the gallery. */
const SECTION_IMAGES = [HERO, "/images/2013/12/retreat-15-web.jpg", "/images/2013/12/retreat-7-web.jpg"];

const gallery = [
  "/images/2013/12/retreat-3-web.jpg",
  "/images/2013/12/retreat-17-web.jpg",
  "/images/2013/12/IMG_2728.jpg",
  "/images/2013/12/retreat-5-web.jpg",
  "/images/2016/09/Svadhisthana-2.jpg",
  "/images/2013/12/retreat-4-web.jpg",
  "/images/2016/09/Svadhisthana-3.jpg",
].filter((src) => !SECTION_IMAGES.includes(src));

export default function BaliRetreatCentrePage() {
  return (
    <>
      <PageHero
        size="tall"
        image={HERO}
        eyebrow={{ label: "Retreats", href: "/retreats" }}
        title="Bali Retreat Centre"
        text="Griya Sekar Sari, our secluded sanctuary in central Ubud: a space for health, healing, transformation, relaxation and personal growth."
        ctas={[
          { label: "View room options", href: "/room-options" },
          { label: "Book your retreat", href: "/bookings" },
        ]}
      />

      <SplitFeature
        image="/images/2013/12/retreat-15-web.jpg"
        imageAlt="Open-air pavilion beside the pool at the Ubud retreat centre"
        title="A rare find in Ubud"
        text="Secluded at the end of a small private laneway, yet a short walk from central Ubud. From here we host our Bali retreats:"
        bullets={["Fasting Detox", "Raw Food", "Superfood Cleanse", "Yoga"]}
        cta={{ label: "Our retreats", href: "/retreats" }}
        tone="mist"
      />

      <Gallery title="The grounds" tone="earth" images={gallery.map((src) => ({ src, alt: "Griya Sekar Sari retreat centre, Ubud" }))} />

      <FeatureGrid
        title="Facilities"
        intro="Traditional Balinese and Javanese architecture, with all the luxuries of Western standards."
        cols={4}
        tone="sand"
        items={[
          { title: "Pool", text: "Laze poolside between sessions." },
          { title: "Yoga pavilion", text: "Home to our daily yoga classes." },
          { title: "Meditation bale", text: "A quiet space to slow down." },
          { title: "Organic gardens", text: "Edible gardens scattered throughout the centre." },
          { title: "Bedrooms & bathrooms", text: "Comfortable rooms, each named after a chakra." },
          { title: "Flowing streams", text: "Water meanders around and through the grounds." },
          { title: "Boutique setting", text: "An eclectic mix of Balinese and Javanese design." },
          { title: "Free WiFi", text: "Stay connected, or switch off entirely." },
        ]}
      />

      <Statement text="Guests call it an ‘oasis’, ‘Narnia’, a ‘safe bubble’ and, above all, a safe environment to let go and heal." />

      <SplitFeature
        image="/images/2013/12/retreat-7-web.jpg"
        imageAlt="Thatched bale among the tropical gardens"
        title="Location"
        text="Nestled away in secluded rice paddies, yet central enough to enjoy everything Ubud, Bali’s cultural mecca, has to offer."
        bullets={[
          "A 10 minute walk to restaurants, the central market and boutique shopping",
          "A true healing oasis for guests who want to completely unplug",
          "Full seclusion in a central location",
        ]}
        reverse
        tone="mist"
      />

      <CTABand
        title="Take the next step"
        text="Find the room that suits you, then book your retreat."
        cta={{ label: "View room options", href: "/room-options" }}
        secondary={{ label: "Book your retreat", href: "/bookings" }}
      />
    </>
  );
}
