import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Statement from "@/components/sections/Statement";
import FeatureGrid from "@/components/sections/FeatureGrid";
import SplitFeature from "@/components/sections/SplitFeature";
import PeopleGrid from "@/components/sections/PeopleGrid";
import LogoMarquee from "@/components/sections/LogoMarquee";
import CardGrid from "@/components/sections/CardGrid";
import CTABand from "@/components/sections/CTABand";
import LocalTeam from "@/components/pages/about/LocalTeam";
import OurImpact from "@/components/pages/about/OurImpact";
import { awards } from "@/lib/awards";
import { team } from "@/content/team";

export const metadata: Metadata = {
  title: "About us",
  description:
    "We aim to ‘set the light bulb off’, provide a platform for ‘moments of clarity’, and give you the support to make positive life changing decisions.",
};

const [kate, pat, lola] = team;

export default function AboutPage() {
  return (
    <>
      <PageHero
        variant="editorial"
        image="/images/2013/07/Natural-Instinct-Healing-about.jpg"
        imageAlt="A Balinese blessing ceremony in the garden of the retreat centre"
        eyebrow="About us"
        title="Our story"
        text="Our mission is to make the world a better place — one person at a time."
        ctas={[
          { label: "Meet the team", href: "#meet-the-team" },
          { label: "Our impact", href: "#our-impact" },
        ]}
        position="center 60%"
      />

      <FeatureGrid
        title="Why we do this"
        intro="Practical tools and serene environments for meaningful, transformational experiences."
        tone="mist"
        cols={3}
        items={[
          { title: "Vision", text: "To transform the lives of our clients." },
          {
            title: "Why",
            text: "Everyone deserves health and happiness — and it starts with you in your full potential, empowered and making a difference in the world.",
          },
          {
            title: "Mission",
            text: "To ‘set the light bulb off’, provide a platform for ‘moments of clarity’, and support you to make positive life-changing decisions.",
          },
        ]}
      />

      <SplitFeature
        image="/images/2013/12/retreat-15-web.jpg"
        imageAlt="Open-air pavilion at the Ubud retreat centre"
        title="Core values & agreements"
        text="Drawn from Don Miguel Ruiz’s The Four Agreements and the philosophy of naturopathic medicine."
        bullets={[
          "Be impeccable with your word",
          "Don’t take anything personally",
          "Don’t make assumptions",
          "Always do your best",
          "First do no harm",
          "The healing power of nature",
          "Follow your intuition",
          "Have fun & celebrate",
        ]}
        tone="sand"
      />

      <PeopleGrid
        id="meet-the-team"
        title="Meet the team"
        people={[
          { name: kate.name, role: kate.role, image: kate.photo, href: `/about-us/${kate.slug}`, text: "Naturopath, nutritionist, intuitive healer, yoga teacher and author of The Essential Cleanse." },
          { name: pat.name, role: pat.role, image: pat.photo, href: `/about-us/${pat.slug}`, text: "Supports and inspires others to become the best possible version of themselves." },
          { name: "Alice Howlett", role: "Naturopath", image: "/images/2019/12/Alice-Square.jpg", text: "A holistic, down-to-earth approach — passionate about medicinal plants, nature and medical astrology." },
          { name: "Alex O’Brien", role: "Nutritionist", image: "/images/2018/02/jane-alex-00906-3-e1517803819682.jpg", text: "Blends nutrition, energy, movement and intuitive touch; studied yoga at Anand Prakash Ashram, Rishikesh." },
          { name: "Clare Boyd", role: "Yoga teacher", image: "/images/2019/12/Clare-square.jpg", text: "Moves stagnant energy through body and breath, bringing awareness and harmony to mind, body and spirit." },
          { name: lola.name, role: lola.role, image: lola.photo, href: `/about-us/${lola.slug}`, text: "Endeavour College-trained naturopath bringing healing out of the clinic and into nature." },
        ]}
      />

      <LocalTeam
        title="Our Balinese family"
        text="Guest relations, yoga, media, massage, drivers, rooms and kitchen — our local team bring their piece of Indonesian culture, and that contagious Balinese smile, to every stay."
        people={[
          { name: "Pica", image: "/images/2017/06/Pica-copy.jpg" },
          { name: "Iluh", image: "/images/2013/07/Iluh-copy.jpg" },
          { name: "Wayan", image: "/images/2017/06/Wayan-copy.jpg" },
          { name: "Made", image: "/images/2017/06/Made-copy.jpg" },
          { name: "Ketut", image: "/images/2017/06/Ketut-copy.jpg" },
          { name: "Putu", image: "/images/2017/06/Putu-copy.jpg" },
          { name: "Agung", image: "/images/2017/06/Agung-copy.jpg" },
        ]}
      />

      <Statement text="One person at a time we set out to empower, educate, inspire and support the individual — so that they can do the same for others." />

      <OurImpact />

      <LogoMarquee logos={awards} title="Award-winning retreats" />

      <CardGrid
        title="Get to know us"
        tone="mist"
        cols={4}
        layout="stacked"
        cards={[
          { title: "Testimonials", text: "Real stories from our guests.", image: "/images/2016/02/Bali-fasting-day-11.jpg", href: "/testimonials" },
          { title: "Press & awards", text: "As seen in BBC Travel, WellBeing and more.", image: "/images/2013/12/retreat-5-web.jpg", href: "/press" },
          { title: "Information video", text: "A glimpse inside our Ubud retreat centre.", image: "/images/2013/12/retreat-1-web.jpg", href: "/about-us/information-video" },
          { title: "FAQ", text: "Answers before you book.", image: "/images/2016/02/bali-transformation-retreat-2.jpg", href: "/faq" },
        ]}
      />

      <CTABand
        image="/images/2012/01/optin-bottom-bg.jpg"
        title="Come and heal with us"
        text="Qualified, constant support throughout your stay — whichever of our team is hosting."
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Explore retreats", href: "/retreats" }}
      />
    </>
  );
}
