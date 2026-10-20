import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Statement from "@/components/sections/Statement";
import IndexList from "@/components/sections/IndexList";
import SplitFeature from "@/components/sections/SplitFeature";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CTABand from "@/components/sections/CTABand";
import { awards } from "@/lib/awards";
import { site } from "@/lib/site";
import { links } from "@/content/retreats";

export const metadata: Metadata = {
  title: "Retreat Programs — Bali, Australia & Spain",
  description:
    "Natural Instinct Healing's retreats provide unique detox, yoga and fasting programs in serene environments, offering a holistic and transformational experience.",
};

export default function Retreats() {
  return (
    <>
      <PageHero
        variant="editorial"
        image="/images/2016/02/Bali-fasting-day-5.jpg"
        imageAlt="Guests resting by the pool at the Bali retreat centre"
        eyebrow="Nine programs · three countries"
        title="Retreat programs"
        text="Detox, fasting and yoga programs in serene settings across Bali, Australia and Spain — or from home."
        ctas={[
          { label: "View dates", href: "/bookings" },
          { label: "All programs", href: "#programs" },
        ]}
      />

      <IndexList
        id="programs"
        title="Choose your program"
        intro="Our signature fasting detox runs in three countries, alongside specialised programs in Bali and from home."
        items={[
          { title: "Bali fasting detox retreat", meta: "Ubud · Signature", text: "Our award-winning 7 and 10-night fasting detox.", image: "/images/2012/01/home-bali-fasting-retreat.jpg", href: "/bali-detox-retreat" },
          { title: "Australia fasting detox retreat", meta: "Northern NSW", text: "Seven nights at Gymea Eco Retreat beneath Mt Warning.", image: "/images/2019/01/123_0850_Gymea_Retreat_Magnesium_Pool.jpg", href: "/australia-fasting-detox-retreat" },
          { title: "Spain fasting detox retreat", meta: "Mallorca", text: "Our detox program at the Son Sion finca.", image: "/images/2018/12/23-800x530.jpg", href: "/spainretreat" },
          { title: "Bali ‘Total Transformation’", meta: "12 nights", text: "Pre-fast superfood cleanse plus our ten-day fast.", image: "/images/2012/01/bali-transformation-retreat-home.jpg", href: "/total-transformation-health-retreat" },
          { title: "Bali raw live food health retreat", meta: "7 nights", text: "Simply Raw — cleanse while eating as nature intended.", image: "/images/2012/01/home-bali-superfood-retreat-web.jpg", href: "/bali-raw-live-food-health-retreat" },
          { title: "Bali yoga retreat", meta: "Groups", text: "Tailored group yoga retreats with a healthy dietary program.", image: "/images/2012/01/home-bali-yoga-retreat-web.jpg", href: "/bali-yoga-retreat" },
          { title: "Bali ‘Feel aLIVE’ superfood cleanse", meta: "Cleanse", text: "An alkaline liquid superfood cleanse.", image: "/images/2012/01/bali-superfood-retreat-home.jpg", href: "/superfood-cleanse" },
          { title: "Bali elite experience retreat", meta: "Annual · Founders", text: "For high performers seeking clarity and peace of mind.", image: "/images/2018/12/artem-bali-476983-unsplash-1.jpg", href: links.eliteInfo },
          { title: "Virtual detox retreat", meta: "At home", text: "One week for a lifetime of change, guided from home.", image: "/images/2020/04/detox-box.jpeg", href: site.external.virtual },
        ]}
      />

      <Statement
        tone="mist"
        text="We draw on extensive networks in local healing and wellness communities to offer a holistic, transformational experience."
        cta={{ label: "Our story", href: "/about-us" }}
      />

      <SplitFeature
        image="/images/2013/12/retreat-15-web.jpg"
        imageAlt="Bali retreat centre pavilion"
        title="Our Bali sanctuary"
        text="Hidden among Ubud's rice paddies, our retreat centre hosts most programs, with seven chakra-inspired room options."
        cta={{ label: "Retreat centre", href: "/bali-retreat-centre" }}
        secondary={{ label: "Room options", href: "/room-options" }}
        tone="earth"
      />

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} />

      <CTABand
        image="/images/2013/12/retreat-1-web.jpg"
        title="Ready to come home?"
        text="See upcoming dates and secure your place."
        cta={{ label: "Bookings", href: "/bookings" }}
        secondary={{ label: "Contact us", href: "/contact-us-enquiries" }}
      />
    </>
  );
}
