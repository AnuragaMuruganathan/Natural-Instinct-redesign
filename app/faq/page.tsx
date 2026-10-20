import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import FAQ from "@/components/sections/FAQ";
import CTABand from "@/components/sections/CTABand";
import { faqGroups } from "@/content/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Our most commonly asked questions. If your query has not been answered, let us know and we will be happy to respond.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        size="short"
        image="/images/2013/12/retreat-3-web.jpg"
        title="Questions & answers"
        text="Everything guests usually ask before joining us. Can’t find yours? We’ll happily answer."
        ctas={[{ label: "Ask us", href: "/contact-us-enquiries" }]}
      />

      {faqGroups.map((g, i) => (
        <FAQ
          key={g.title}
          title={g.title}
          items={g.items}
          tone={i % 2 ? "mist" : "paper"}
          aside={
            i === 0 ? (
              <p className="mt-4 max-w-xs text-earth/70">
                Still unsure? Email{" "}
                <a href={`mailto:${site.email}`} className="text-leaf-deep underline underline-offset-4">
                  {site.email}
                </a>
                .
              </p>
            ) : i === 2 ? (
              <p className="mt-4 max-w-xs text-earth/70">
                Dates and registration are on our{" "}
                <Link href="/bookings" className="text-leaf-deep underline underline-offset-4">
                  bookings page
                </Link>
                .
              </p>
            ) : undefined
          }
        />
      ))}

      <CTABand
        image="/images/2016/02/Bali-fasting-day-5.jpg"
        title="Ready when you are"
        text="Choose your program and dates, or send us your questions first."
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Contact us", href: "/contact-us-enquiries" }}
      />
    </>
  );
}
