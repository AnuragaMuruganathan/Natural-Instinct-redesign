import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import { FAQList } from "@/components/sections/FAQ";
import CTABand from "@/components/sections/CTABand";
import { faqGroups } from "@/content/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Our most commonly asked questions. If your query has not been answered, let us know and we will be happy to respond.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function FaqPage() {
  const total = faqGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <>
      <PageHero
        variant="plain"
        eyebrow={`${total} answers · ${faqGroups.length} topics`}
        title="Questions & answers"
        text="Everything guests usually ask before joining us. Can’t find yours? We’ll happily answer."
        ctas={[{ label: "Ask us", href: "/contact-us-enquiries" }]}
      />

      <section className="section bg-paper">
        <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
          <aside className="md:col-span-4 lg:col-span-3">
            <div className="md:sticky md:top-28">
              <nav aria-label="FAQ topics">
                <p className="text-eyebrow uppercase tracking-[0.2em] text-earth/60">Topics</p>
                <ul className="mt-3 flex flex-wrap gap-2 md:flex-col md:gap-0 md:border-t md:border-earth/15">
                  {faqGroups.map((g) => (
                    <li key={g.title} className="md:border-b md:border-earth/15">
                      <a
                        href={`#${slug(g.title)}`}
                        className="flex min-h-11 items-center justify-between gap-4 rounded-full border border-earth/20 px-4 transition-colors hover:border-earth hover:bg-earth hover:text-white md:rounded-none md:border-0 md:px-0 md:py-3 md:hover:bg-transparent md:hover:text-leaf-deep"
                      >
                        <span>{g.title}</span>
                        <span className="hidden text-sm tabular-nums text-earth/50 md:inline">{String(g.items.length).padStart(2, "0")}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 hidden rounded-sm bg-mist p-5 md:block">
                <p className="text-earth/75">
                  Still unsure? Email{" "}
                  <a href={`mailto:${site.email}`} className="break-words text-leaf-deep underline underline-offset-4">
                    {site.email}
                  </a>{" "}
                  or see the{" "}
                  <Link href="/bookings" className="text-leaf-deep underline underline-offset-4">
                    bookings page
                  </Link>{" "}
                  for dates.
                </p>
              </div>
            </div>
          </aside>

          <div className="space-y-14 md:col-span-8 lg:col-span-8 lg:col-start-5 md:space-y-20">
            {faqGroups.map((g, i) => (
              <div key={g.title} id={slug(g.title)} className="scroll-mt-28">
                <div className="mb-5 flex items-baseline gap-4">
                  <span className="text-sm tabular-nums text-leaf-deep">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="h-lg uppercase">{g.title}</h2>
                </div>
                <FAQList items={g.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Ready when you are"
        text="Choose your program and dates, or send us your questions first."
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Contact us", href: "/contact-us-enquiries" }}
      />
    </>
  );
}
