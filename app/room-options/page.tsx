import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Statement from "@/components/sections/Statement";
import SplitFeature from "@/components/sections/SplitFeature";
import CTABand from "@/components/sections/CTABand";
import RoomCards from "@/components/pages/rooms/RoomCards";
import { rooms } from "@/content/rooms";

export const metadata: Metadata = {
  title: "Room Options — Bali Retreat Centre",
  description:
    "Each of our individual rooms is unique, with tiered accommodation options that provide an experience for guests from all walks of life to enjoy.",
};

export default function RoomOptionsPage() {
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2013/10/Manipura-8-web.jpg"
        imageAlt="View over the palms and gardens from the Manipura Room balcony"
        eyebrow={{ label: "Bali retreat centre", href: "/bali-retreat-centre" }}
        title="Room options"
        text="Tiered accommodation for guests from all walks of life. Each room is named after a chakra, and no two are the same."
        ctas={[
          { label: "Pick your room", href: "#rooms" },
          { label: "Book now", href: "/bookings" },
        ]}
      />

      <div id="rooms" className="scroll-mt-20">
        <RoomCards
          tone="mist"
          title="Pick your room"
          intro="From the Royal Room’s private top floor to our Shared Rooms, choose the space that suits you."
          rooms={rooms}
        />
      </div>

      <Statement text="A chakra is a spinning vortex of energy. Each room represents one, yet the whole retreat space holds them all, for a sense of inner connectedness and oneness." />

      <SplitFeature
        image="/images/2013/10/room-options-11-web.jpg"
        imageAlt="Ganesha statue in the retreat centre garden"
        title="Griya Sekar Sari"
        text="We moved into Griya Sekar Sari in 2012. Balinese High Priests blessed the land as sacred, a place for ‘transient guests’ to learn, rest, repair and move on to new lives."
        bullets={[
          "Created by Ida Bagus Surya Buana",
          "His wife Ricka carried on his dream to see it come to life",
        ]}
        cta={{ label: "Explore the retreat centre", href: "/bali-retreat-centre" }}
        tone="sand"
      />

      <CTABand
        image="/images/2013/12/retreat-3-web.jpg"
        title="Found your room?"
        text="Choose your retreat program and reserve your room online."
        cta={{ label: "Go to online booking", href: "/bookings" }}
        secondary={{ label: "View retreat programs", href: "/retreats" }}
      />
    </>
  );
}
