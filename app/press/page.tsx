import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CTABand from "@/components/sections/CTABand";
import PressGrid, { type PressItem } from "@/components/pages/about/PressGrid";
import { awards } from "@/lib/awards";
import { LIVE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Press",
  description:
    "A world renowned health retreat centre celebrated by industry as the leader in Detox, Health & Wellness programs in Asia.",
};

const up = (path: string) => `${LIVE}/wp-content/uploads/${path}`;

const press: PressItem[] = [
  { outlet: "BBC Travel", headline: "Changing lives and perceptions in Ubud", image: "/images/2018/06/bbc-travel-logo.jpg", href: "http://www.bbc.com/travel/story/20130125-changing-lives-and-perceptions-in-ubud" },
  { outlet: "Smart Healthy Women", headline: "Rest yourself into health and wellness", image: "/images/2018/06/shw.jpg", href: "https://smarthealthywomen.com/rest-yourself-in-to-health-and-wellness/" },
  { outlet: "Betty Means Business", headline: "Interview with Kate Reardon", image: "/images/2018/06/betty-means-business.jpg", href: "https://www.bettymeansbusiness.com/kate-r-means-business/" },
  { outlet: "Wellspring Magazine", headline: "Ubud retreat dries out competition", image: "/images/2018/07/Snip20180706_1-e1530849172807.png", href: up("2018/06/Endeavour-College-wellspring_2014.pdf") },
  { outlet: "Wellspring Magazine", headline: "Natural health entrepreneur steps into her true power", image: "/images/2018/06/Snip20180611_2-e1528706635363.png", href: up("2018/06/wellspring_2016_autumn_winter.pdf") },
  { outlet: "WellBeing Magazine", headline: "Boosting fertility", image: "/images/2018/07/Snip20180706_3-e1530849186319.png", href: up("2018/06/WB-Fertility_NOVDEC2013.pdf") },
  { outlet: "WellBeing Magazine", headline: "Retreat to rest", image: "/images/2018/07/Snip20180706_4-e1530849650409.png", href: up("2018/07/Wellbeing-Article-Cover-1.pdf") },
  { outlet: "Birthing Magazine", headline: "Healthy recipes by Kate Reardon", image: "/images/2018/07/brigitte-tohm-254381-unsplash-e1530858857252.jpg", href: up("2018/07/KR-Birthing-Mag-1.pdf") },
  { outlet: "Holistic Bliss", headline: "Having it all, not doing it all", image: "/images/2018/09/Snip20180927_1-e1540189215130.png", href: up("2018/09/Kates-Pages-from-Holistic-Bliss_Oct_Vol-106.pdf") },
  { outlet: "The Beauty Chef", headline: "7 retreats your gut will love", image: "/images/2018/10/Snip20181022_1.png", href: "https://thebeautychef.com/blogs/wordpress-blog-test/7-retreats-your-gut-will-love" },
];

export default function PressPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        image="/images/2013/12/retreat-5-web.jpg"
        imageAlt="Cushioned day bed looking out to the palms at the retreat centre"
        eyebrow={{ label: "About us", href: "/about-us" }}
        title="Press & awards"
        text="A world-renowned health retreat centre, celebrated by industry as a leader in detox, health and wellness in Asia."
        ctas={[{ label: "Read the coverage", href: "#coverage" }]}
      />

      <section className="bg-earth py-12 text-white md:py-16">
        <div className="container-x">
          <h2 className="h-xl uppercase">As seen in</h2>
          <div className="relative mt-8 aspect-[2000/240] w-full md:mt-10">
            <Image
              src="/images/2021/07/Kate_Reardon-media-logos-new-gold.png"
              alt="WellBeing, Elephant, Profile, Health Professional Radio, BBC Travel, asiaSpa, Ecozine, Endeavour College, Women's Health & Fitness, FMTV, Inspired Coach, Nature & Health"
              fill
              sizes="(min-width:1320px) 1240px, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <div id="coverage" className="scroll-mt-20">
        <PressGrid title="Press & media coverage" items={press} />
      </div>

      <LogoMarquee title="Awards for our Bali retreat centre" logos={awards} tone="mist" />

      <FeatureGrid
        title="Industry awards"
        intro="We began with a team of three, one juicer, a dream and a lot of support from family and friends. Now it’s time to give our team recognition from industry."
        tone="sand"
        cols={3}
        items={[
          { title: "Luxury Wellness Centre — Asia Continent Winner", text: "World Luxury Spa Awards · 2020" },
          { title: "Top 15 Luxury Wellness Retreats in Bali", text: "Luxury Lifestyle Awards · 2020" },
          { title: "Luxury Wellness Centre — Global Winner", text: "World Luxury Spa Awards · 2019" },
          { title: "Best Luxury Health & Wellness Retreat in Ubud", text: "Luxury Lifestyle Awards · 2019" },
          { title: "Indonesia’s Best Wellness Retreat", text: "World Spa Awards · 2019" },
          { title: "Best Luxury Health & Wellness Retreat in Ubud, Bali", text: "Luxury Lifestyle Awards · 2018" },
        ]}
      />

      <CTABand
        title="Media enquiries"
        text="For interviews, features or speaking with Kate Reardon, get in touch."
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "Our story", href: "/about-us" }}
      />
    </>
  );
}
