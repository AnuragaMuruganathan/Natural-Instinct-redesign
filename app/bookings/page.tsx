import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import SplitFeature from "@/components/sections/SplitFeature";
import FeatureGrid from "@/components/sections/FeatureGrid";
import CTABand from "@/components/sections/CTABand";
import DatesBoard from "@/components/pages/retreats/DatesBoard";
import { site } from "@/lib/site";
import { links, nextDate } from "@/content/retreats";

export const metadata: Metadata = {
  title: "Detox Retreat Bookings",
  description:
    "All our fasting detox retreat dates and schedule for Bali detox retreats, Australia detox retreats and our annual detox retreat in Spain.",
};

// Dates are filtered against "now" at build time; re-evaluate daily so past dates drop off.
export const revalidate = 86400;

export default function Bookings() {
  const bali = nextDate("bali");
  const aus = nextDate("australia");
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2013/12/retreat-1-web.jpg"
        imageAlt="Pool garden at the Ubud retreat centre"
        title="Bookings"
        text="Retreat dates for Bali, Australia and Spain. Spaces are limited and retreats often sell out well in advance — waitlist members hear about new dates first."
        ctas={[
          bali?.book
            ? { label: `Book Bali ${bali.short}`, href: bali.book }
            : { label: "Join the Bali waitlist", href: links.baliWaitlistKajabi },
          { label: "All dates", href: "#dates" },
        ]}
      />

      <div id="dates" className="scroll-mt-20">
        <DatesBoard
          title="Retreat dates"
          intro="Bookings are made through our secure online portal. Waitlist members get first preference on new dates."
          rows={[
            {
              name: "Bali detox retreats",
              place: "Ubud, Bali",
              dates: bali ? bali.label : "New dates coming soon",
              note: bali
                ? "Our award-winning signature fasting detox. Dates don't work? Join the waitlist for future Bali retreats."
                : "Our award-winning signature fasting detox. New dates coming soon — join the waitlist to hear first.",
              image: "/images/2016/02/Bali-fasting-day-1.jpg",
              learn: "/bali-detox-retreat",
              primary: bali?.book
                ? { label: `Book ${bali.short}`, href: bali.book }
                : { label: "Join waitlist", href: links.baliWaitlistKajabi },
              secondary: bali?.book ? { label: "Waitlist", href: links.baliWaitlistKajabi } : undefined,
            },
            {
              name: "Australia detox retreats",
              place: "Gymea Eco Retreat, NSW",
              dates: aus ? aus.label : "New dates coming soon",
              note: "Enchanting accommodation, a secluded location and expert hosts. Be first notified — they often sell out well in advance.",
              image: "/images/2019/01/123_0850_Gymea_Retreat_Magnesium_Pool.jpg",
              learn: "/australia-fasting-detox-retreat",
              primary: aus?.book
                ? { label: `Book ${aus.short}`, href: aus.book }
                : { label: "Join waitlist", href: links.ausWaitlist },
              secondary: aus?.book ? { label: "Waitlist", href: links.ausWaitlist } : undefined,
            },
            {
              name: "Spain detox retreat",
              place: "Son Sion, Mallorca",
              dates: "Register interest",
              note: "Our annual European retreat at a Mediterranean finca. Register to receive the info brochure with dates and pricing.",
              image: "/images/2019/04/20-800x530-800x530.jpg",
              learn: "/spainretreat",
              primary: { label: "Register interest", href: "/contact-us-enquiries" },
            },
            {
              name: "Elite retreats",
              place: "Hosted by our founders",
              dates: "Annually",
              note: "An exclusive retreat for high performers seeking the clarity to perform at their physical, mental and spiritual best.",
              image: "/images/2018/12/artem-bali-476983-unsplash-1.jpg",
              learn: links.eliteInfo,
              primary: { label: "Apply", href: links.eliteApply },
            },
          ]}
        />
      </div>

      <FeatureGrid
        title="Good to know"
        tone="mist"
        cols={3}
        items={[
          { title: "Secure your place", text: "A 25% non-refundable deposit; balance due no later than 30 days before arrival." },
          { title: "Twin share", text: "15% off for couples and twin share (2 people in one bedroom), shown in the room options." },
          { title: "Safe payment", text: "Bookings are made online by credit card — 100% secure." },
        ]}
      />

      <SplitFeature
        image="/images/2020/03/sage-friedman-HS5CLnQbCOc-unsplash.jpg"
        imageAlt="Woman watching the sunset over hills"
        title="A message from our founders"
        text="After over 15 years of retreats we've emerged with a renewed brand and a deeper sense of community — a new story of wholeness, connection and wellbeing. It is time to bring yourself Home."
        cta={{ label: "Our story", href: "/about-us" }}
        secondary={{ label: "FAQ", href: "/faq" }}
        tone="earth"
        reverse
      />

      <CTABand
        tone="sand"
        title="Questions before you book?"
        text={
          <>
            Call or WhatsApp Pat on{" "}
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="whitespace-nowrap underline underline-offset-4">
              {site.phone}
            </a>
            , or send us an enquiry.
          </>
        }
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "WhatsApp", href: site.whatsappHref }}
      />
    </>
  );
}
