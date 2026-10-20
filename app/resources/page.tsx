import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Statement from "@/components/sections/Statement";
import CardGrid from "@/components/sections/CardGrid";
import CTABand from "@/components/sections/CTABand";
import { LIVE, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Online learning, retreats & courses from Natural Instinct Healing: virtual detox retreats, the Health & Healing Hub, the Lean In podcast, meditation and more.",
};

const KAJABI = "https://natural-instinct-healing.mykajabi.com";

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        eyebrow="Online learning, retreats & courses"
        image="/images/2020/03/sage-friedman-HS5CLnQbCOc-unsplash.jpg"
        position="center 60%"
        title="Sustainable wellness"
        text="Online learning, retreats & courses: the tools and support for lasting health, wherever you are."
        ctas={[
          { label: "Virtual retreats", href: site.external.virtual },
          { label: "Lean In podcast", href: "/lean-in" },
        ]}
      />

      <Statement
        tone="mist"
        text="Not all of you can reach us, so we’re bringing the retreats you love, and the community who support you, into your home."
        cta={{ label: "Virtual retreat details", href: site.external.virtual }}
      />

      <CardGrid
        title="Online learning, retreats & courses"
        intro="Live and on-demand programs, free calls and podcasts to keep you supported between retreats."
        cols={4}
        layout="stacked"
        cards={[
          { title: "Live virtual retreats", meta: "7 days · live & on demand", text: "Retreat with support from us in your home.", image: "/images/2021/05/Virtual-Detox-Retreat-small.jpg", href: site.external.virtual },
          { title: "The Health & Healing Hub", meta: "Membership", text: "Our v2.0 all-access membership health portal.", image: "/images/2020/03/Hub-image.jpg", href: `${KAJABI}/TheHub` },
          { title: "Nourish & Support Offer", meta: "Free", text: "Free 15 min call + free 10 x meditation bundle.", image: "/images/2020/03/support.jpg", href: "/nourish" },
          { title: "Lean In: the podcast", meta: "Podcast", text: "Direct experiences & deep healing through story.", image: "/images/2013/07/Kate-Reardon.jpg", href: "/lean-in" },
          { title: "Applied Meditation", meta: "21 days", text: "A journey to develop a self-led meditation practice.", image: "/images/2020/05/shutterstock_311457725-scaled.jpg", href: `${KAJABI}/appliedmeditation` },
          { title: "The Detox Box", meta: "Home cleanse", text: "A toolbox designed to rejuvenate your whole self.", image: "/images/2020/04/detox-box.jpeg", href: `${LIVE}/detoxbox/` },
          { title: "Wellness & Connect Call", meta: "Free · 15 min", text: "A free consult to explore your health.", image: "/images/2013/12/retreat-4-web.jpg", href: "https://calendly.com/naturalinstincthealing/wellnessconnectioncall" },
          { title: "The Holistic Path", meta: "12 weeks", text: "A 12 week journey to holistic health.", image: "/images/2024/03/yoke160316-24.jpg", href: `${KAJABI}/TheHolisticPath` },
        ]}
      />

      <CardGrid
        title="Recommended resources"
        cols={4}
        tone="mist"
        aspect="aspect-[4/3]"
        cards={[
          { title: "Articles", text: "Articles written by our experts.", image: "/images/2013/07/resources-5-web.jpg", href: "/blog" },
          { title: "Recipes", text: "Healthy recipes to enjoy at home.", image: "/images/2013/07/resources-1-web.jpg", href: `${LIVE}/category/knowledgebase/recipes/` },
          { title: "Books & DVDs", text: "Inspiring, empowering and educational picks.", image: "/images/2013/07/resources-3-web.jpg", href: "/resources/books-dvds" },
          { title: "Partners & Projects", text: "People and projects we wholeheartedly support.", image: "/images/2013/07/resources-6.jpg", href: "/resources/partners-projects" },
        ]}
      />

      <CTABand
        image="/images/2012/01/optin-bottom-bg.jpg"
        title="Free 5 day detox challenge"
        text="Kick-start your health from home with our free guided challenge."
        cta={{ label: "Sign up here", href: "/5-day-detox-challenge" }}
        secondary={{ label: "Services", href: "/services" }}
      />
    </>
  );
}
