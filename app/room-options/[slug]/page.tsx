import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import SplitFeature from "@/components/sections/SplitFeature";
import Gallery from "@/components/sections/Gallery";
import CTABand from "@/components/sections/CTABand";
import RoomCards from "@/components/pages/rooms/RoomCards";
import Button from "@/components/ui/Button";
import { rooms, getRoom } from "@/content/rooms";

export const dynamicParams = false;

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  return { title: room.metaTitle, description: room.metaDescription };
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const n = room.features.length;
  const cols = n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : 2;
  // The three rooms that follow this one (wrapping round), so every room page links onward.
  const idx = rooms.findIndex((r) => r.slug === room.slug);
  const others = [1, 2, 3].map((k) => rooms[(idx + k) % rooms.length]).filter((r) => r.slug !== room.slug);
  // Keep the hero and chakra photo out of the gallery.
  const gallery = room.gallery.filter((src) => src !== room.hero && src !== room.chakra.image);

  return (
    <>
      <PageHero
        size="tall"
        image={room.hero}
        position={room.heroPosition}
        title={room.name}
        text={`${room.tier}. ${room.summary}`}
        ctas={[
          { label: "Book your retreat", href: "/bookings" },
          { label: "All room options", href: "/room-options" },
        ]}
      />

      <FeatureGrid title="In the room" items={room.features} cols={cols} tone="paper" />

      <SplitFeature
        image={room.chakra.image}
        imageAlt={`${room.name} at Griya Sekar Sari, Ubud`}
        title={room.chakra.title}
        text={room.chakra.text}
        tone="earth"
        reverse
      />

      <Gallery
        title={`Inside ${room.name}`}
        tone="mist"
        images={gallery.map((src, i) => ({ src, alt: `${room.name} photo ${i + 1}` }))}
      />

      <RoomCards title="Other rooms" intro="Every room is named after a chakra. No two are the same." rooms={others} />
      <div className="bg-paper pb-16 md:pb-20">
        <div className="container-x">
          <Button href="/room-options" variant="ghost">
            All rooms
          </Button>
        </div>
      </div>

      <CTABand
        image="/images/2013/12/retreat-3-web.jpg"
        title="Take the next step"
        text="Choose your retreat program, then reserve your room online."
        cta={{ label: "Go to online booking", href: "/bookings" }}
        secondary={{ label: "View retreat programs", href: "/retreats" }}
      />
    </>
  );
}
