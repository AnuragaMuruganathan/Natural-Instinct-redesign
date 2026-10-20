import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Testimonials from "@/components/sections/Testimonials";
import VideoBlock from "@/components/sections/VideoBlock";
import CTABand from "@/components/sections/CTABand";
import TestimonialWall from "@/components/pages/testimonials/TestimonialWall";
import { featured, stories, videoTestimonial } from "@/content/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Testimonials from real people whose lives were changed by our holistic wellness programs. They tried it, and they certainly loved it.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        image="/images/2016/02/Bali-fasting-day-11.jpg"
        title="In our guests’ words"
        text="Real people, real names, real photos — whose lives changed on retreat with us."
        ctas={[
          { label: "Book a retreat", href: "/bookings" },
          { label: "Read their stories", href: "#stories" },
        ]}
      />

      <Testimonials title="Lives transformed" items={featured} tone="mist" />

      <VideoBlock
        title="Video testimonials"
        text="Guests share their experience on camera — dozens more on our YouTube channel."
        poster="/images/2016/02/bali-transformation-retreat-2.jpg"
        youtube={videoTestimonial}
        tone="earth"
      />

      <div id="stories" className="scroll-mt-20">
        <TestimonialWall title="Stories from the retreat" stories={stories} />
      </div>

      <CTABand
        image="/images/2013/12/retreat-3-web.jpg"
        title="Write your own story"
        text="Fasting, detox and healing retreats in Bali, Australia and Spain."
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Explore retreats", href: "/retreats" }}
      />
    </>
  );
}
