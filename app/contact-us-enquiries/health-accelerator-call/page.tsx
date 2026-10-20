import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StatsBand from "@/components/sections/StatsBand";
import CTABand from "@/components/sections/CTABand";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Health Accelerator Call",
  description:
    "Book a free 30 minute Health Accelerator call with Natural Instinct Healing to explore your health and how we can help you reach your full potential.",
};

// The original page embedded an AppointmentCore scheduler, but that booking link now reports "inactive",
// so visitors request a time directly. The Google pre-call form from the original page is still live.
const PRECALL_FORM = "https://docs.google.com/forms/d/1M7VegUXeE8U6zY1Eg6TMhrm3t-Wryx4lqscS6ew1Vd0/viewform";

const steps = ["Request a time that suits you", "Fill in the short pre-call form", "We call you, ready to make a positive health impact"];

export default function HealthAcceleratorPage() {
  return (
    <>
      <PageHero
        size="short"
        image="/images/2020/03/support.jpg"
        title="Health accelerator call"
        text="You hold your health as a priority. Let’s connect and see how we can help you reach your full potential."
        ctas={[{ label: "Book your call", href: "#book" }]}
      />

      <StatsBand
        tone="leaf"
        stats={[
          { value: "30 min", label: "One-to-one call" },
          { value: "$97", label: "Valued at" },
          { value: "Free", label: "Currently offered" },
        ]}
      />

      <section id="book" className="bg-paper section scroll-mt-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="h-xl uppercase">Book your call</h2>
            <p className="lede mt-5 text-earth/75">
              We’ll get a snapshot of where you are at, and how we can help you reach your full health potential.
            </p>
            <ol className="mt-8 border-t border-earth/15">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4 border-b border-earth/15 py-4">
                  <span className="text-sm tabular-nums text-leaf-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            <div className="flex flex-col justify-between rounded-sm bg-earth p-6 text-white sm:col-span-2 md:p-10">
              <div>
                <h3 className="h-lg uppercase">Request your time</h3>
                <p className="mt-3 max-w-lg text-white/75">
                  Tell us a few times that suit you and we’ll confirm your call. Mention “Health Accelerator call” in your message.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact-us-enquiries">Message us</Button>
                <Button href={site.whatsappHref} variant="ghost-light">WhatsApp</Button>
              </div>
            </div>
            <div className="rounded-sm border border-earth/15 p-6 md:p-8">
              <h3 className="text-[1.2rem] uppercase tracking-[0.04em]">Pre-call form</h3>
              <p className="mt-2 text-earth/70">Complete it once your time is set, and we’re ready to go.</p>
              <div className="mt-5">
                <Button href={PRECALL_FORM} variant="ghost">Open the form</Button>
              </div>
            </div>
            <div className="rounded-sm bg-mist p-6 md:p-8">
              <h3 className="text-[1.2rem] uppercase tracking-[0.04em]">Prefer email?</h3>
              <p className="mt-2 text-earth/70">Write to us any time.</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Health Accelerator call")}`} className="mt-5 inline-flex min-h-11 items-center break-all text-leaf-deep underline underline-offset-4">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        image="/images/2013/12/retreat-15-web.jpg"
        title="Come back home to yourself"
        text="Award-winning fasting & detox retreats in Bali, Australia and Spain."
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "Explore retreats", href: "/retreats" }}
      />
    </>
  );
}
