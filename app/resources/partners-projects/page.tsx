import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import CTABand from "@/components/sections/CTABand";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Partners & Projects",
  description:
    "Social entrepreneurs, industry leaders and projects that we’re giving our big stamp of Natural Instinct Healing approval to.",
};

const partners = [
  {
    name: "Kinfolk & Co.",
    logo: "/images/2013/08/logo.png",
    href: "https://kinfolkandco.com/",
    text: "Contemporary, durable, functional pieces made with love by Aysha: long-time friend, NIH retreat guest and often our resident yoga teacher on Australian retreats.",
  },
  {
    name: "FMTV",
    logo: "/images/2013/08/FMTV.png",
    href: "http://www.foodmatters.tv/",
    text: "An online streaming channel for health & wellness: documentaries, mind & body segments, recipes, yoga and exercise. Our founder Kate Reardon is one of its experts.",
  },
  {
    name: "Brisbane Natural Health",
    logo: "/images/2013/08/Brisbane-Natural-Health2.jpg",
    href: "http://brisbanenaturalhealth.com/",
    text: "A vibrant holistic clinic specialising in collaborative care. Founder Katherine Maslen is a past NIH guest and long-time supporter, and we continue to collaborate.",
  },
  {
    name: "More Than Me",
    logo: "/images/2013/08/More-than-Me-1.jpg",
    href: "https://morethanme.org/",
    text: "Getting girls off the street and into school in Liberia, West Africa. Board member Erica Duncan shared their work with us on a Bali fasting detox retreat.",
  },
  {
    name: "Taman Petanu",
    logo: "/images/2013/08/Taman-Petanu-Logo.png",
    href: "http://www.tamanpetanu.com/home",
    text: "Our neighbours in Bali: a consciously evolving model community, rich in learning on sustainability, permaculture and eco principles.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        size="short"
        image="/images/2016/02/Bali-fasting-day-2.jpg"
        position="center 40%"
        title="Partners & projects"
        text="Social entrepreneurs, industry leaders and projects that carry our big stamp of approval."
        ctas={[{ label: "All resources", href: "/resources" }]}
      />

      <section className="bg-paper section">
        <div className="container-x">
          <h2 className="h-xl mb-8 uppercase md:mb-10">People we believe in</h2>
          <Stagger className="border-t border-earth/15" gap={0.06}>
            {partners.map((p) => (
              <StaggerItem key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid items-center gap-5 border-b border-earth/15 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="relative h-28 w-full max-w-[220px] overflow-hidden rounded-sm bg-white md:col-span-3 md:h-32 md:max-w-none">
                    <Image src={p.logo} alt={`${p.name} logo`} fill sizes="260px" className="object-contain p-4" />
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="text-[1.5rem] uppercase tracking-[0.03em] transition-colors group-hover:text-leaf-deep">{p.name}</h3>
                    <p className="mt-2 max-w-2xl text-earth/70">{p.text}</p>
                  </div>
                  <span className="inline-flex min-h-11 items-center gap-2 text-eyebrow uppercase tracking-[0.2em] md:col-span-2 md:justify-end">
                    Visit
                    <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand
        image="/images/2013/12/retreat-3-web.jpg"
        title="Explore more resources"
        text="Online courses, podcasts, books and more to support your health."
        cta={{ label: "Resources", href: "/resources" }}
        secondary={{ label: "Books & DVDs", href: "/resources/books-dvds" }}
      />
    </>
  );
}
