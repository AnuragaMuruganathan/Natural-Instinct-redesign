import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import SplitFeature from "@/components/sections/SplitFeature";
import CTABand from "@/components/sections/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import ContactForm from "@/components/pages/contact/ContactForm";
import { socialIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "To learn more about our programs, get in touch and one of our team will get back to you as soon as possible with further details.",
};

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

export default function ContactPage() {
  const details = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, note: "General enquiries" },
    { label: "Phone", value: site.phone, href: tel(site.phone), note: "Australian mobile · bookings & enquiries" },
    { label: "WhatsApp", value: site.whatsapp, href: site.whatsappHref, note: "Bali mobile · easy WhatsApp chat" },
  ];
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2023/11/Tjumpuan-ridge-Ubud.jpg"
        imageAlt="Tjampuhan ridge walk above Ubud"
        title="Reach out"
        text="We are here for you, and because of you. Ask us anything about retreats, programs or consultations."
      />

      <section className="bg-paper section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="h-xl uppercase">Let’s talk</h2>
            <p className="lede mt-5 max-w-md text-earth/75">
              We’d love to chat about how we can best support you. Call, message or email, whichever suits.
            </p>
            <ul className="mt-8 border-t border-earth/15">
              {details.map((d) => {
                const ext = d.href.startsWith("http");
                return (
                  <li key={d.label} className="border-b border-earth/15">
                    <a
                      href={d.href}
                      target={ext ? "_blank" : undefined}
                      rel={ext ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <span className="min-w-0">
                        <span className="block text-eyebrow uppercase tracking-[0.2em] text-leaf-deep">{d.label}</span>
                        <span className="mt-1 block break-words text-[1.2rem] transition-colors group-hover:text-leaf-deep md:text-[1.4rem]">
                          {d.value}
                        </span>
                        <span className="block text-[0.9rem] text-earth/60">{d.note}</span>
                      </span>
                      <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                        <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ul className="flex gap-2">
                {site.socials.map((s) => {
                  const Icon = socialIcon[s.label];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-earth/20 transition-colors hover:border-leaf hover:bg-leaf hover:text-white"
                      >
                        {Icon ? <Icon /> : s.label[0]}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-sm bg-mist p-6 md:p-10">
              <h2 className="h-lg uppercase">Send a message</h2>
              <p className="mb-8 mt-2 text-earth/70">Fill in the form and we’ll get back to you as soon as possible.</p>
              <ContactForm to={site.email} />
            </div>
          </Reveal>
        </div>
      </section>

      <SplitFeature
        image="/images/2023/11/Tjumpuan-ridge-Ubud.jpg"
        imageAlt="Tjampuhan ridge walk above Ubud"
        title="Ubud, Bali"
        text="Our private retreat centre is nestled in secluded rice paddies: a true healing oasis, yet central to everything Ubud offers."
        bullets={["Full seclusion, central location", "10 minute walk to Ubud", "Restaurants & central market", "Boutique shopping"]}
        cta={{ label: "The retreat centre", href: "/bali-retreat-centre" }}
        secondary={{ label: "Bookings", href: "/bookings" }}
        tone="sand"
        reverse
      />

      <CTABand
        title="Free health accelerator call"
        text="A 30 minute call to learn about you, your health and your aspirations."
        cta={{ label: "Book your call", href: "/contact-us-enquiries/health-accelerator-call" }}
      />
    </>
  );
}
