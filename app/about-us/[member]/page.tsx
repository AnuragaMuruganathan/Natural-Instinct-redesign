import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import Prose from "@/components/sections/Prose";
import FeatureGrid from "@/components/sections/FeatureGrid";
import CTABand from "@/components/sections/CTABand";
import MemberIntro from "@/components/pages/about/MemberIntro";
import { team, getMember } from "@/content/team";

export const dynamicParams = false;

export function generateStaticParams() {
  return team.map((m) => ({ member: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ member: string }> }): Promise<Metadata> {
  const { member } = await params;
  const m = getMember(member);
  if (!m) return {};
  return { title: m.name, description: m.metaDescription };
}

const heroes: Record<string, string> = {
  "kate-reardon": "/images/2013/12/retreat-15-web.jpg",
  "pat-reardon": "/images/2013/12/retreat-3-web.jpg",
  "lola-taylor": "/images/2013/12/retreat-17-web.jpg",
};

export default async function MemberPage({ params }: { params: Promise<{ member: string }> }) {
  const { member } = await params;
  const m = getMember(member);
  if (!m) notFound();

  return (
    <>
      <PageHero size="short" image={heroes[m.slug]} title={m.name} text={m.role} />

      <MemberIntro name={m.name} portrait={m.portrait} intro={m.intro} credentials={m.credentials} services={m.services} />

      <Prose title={`${m.first}’s journey`} tone="mist">
        {m.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Prose>

      <FeatureGrid title="Q & A" tone="paper" cols={3} items={m.qa.map((x) => ({ title: x.q, text: x.a }))} />

      <CTABand
        image="/images/2016/02/Bali-fasting-day-2.jpg"
        title={`Retreat with ${m.first}`}
        text="Let us know in your enquiry if you have a preference for one of our team."
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Meet the team", href: "/about-us#meet-the-team" }}
      />
    </>
  );
}
