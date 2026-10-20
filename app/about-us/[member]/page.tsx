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

/** Place photos for members whose only portrait is a pre-cut circle PNG (it can't be cover-cropped into the hero). */
const heroes: Record<string, string> = {
  "lola-taylor": "/images/2013/12/retreat-17-web.jpg",
};

export default async function MemberPage({ params }: { params: Promise<{ member: string }> }) {
  const { member } = await params;
  const m = getMember(member);
  if (!m) notFound();

  // A rectangular photo goes in the hero; otherwise the hero shows the retreat centre and the circular portrait stays in the intro.
  const photoHero = !m.photo.endsWith(".png");

  return (
    <>
      <PageHero
        variant="split"
        image={photoHero ? m.photo : heroes[m.slug] ?? "/images/2013/12/retreat-17-web.jpg"}
        imageAlt={photoHero ? `Portrait of ${m.name}` : "The Natural Instinct Healing retreat centre in Ubud"}
        position={photoHero ? "center 25%" : undefined}
        eyebrow={{ label: "Our team", href: "/about-us#meet-the-team" }}
        title={m.name}
        text={m.intro}
        facts={[{ label: "Role", value: m.role }]}
        ctas={[{ label: "Book a retreat", href: "/bookings" }]}
      />

      <MemberIntro
        name={m.name}
        portrait={photoHero ? undefined : m.portrait}
        credentials={m.credentials}
        services={m.services}
        tone={photoHero ? "sand" : "mist"}
      />

      <Prose title={`${m.first}’s journey`} tone="paper">
        {m.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Prose>

      <FeatureGrid title="Q & A" tone="mist" cols={3} items={m.qa.map((x) => ({ title: x.q, text: x.a }))} />

      <CTABand
        title={`Retreat with ${m.first}`}
        text="Let us know in your enquiry if you have a preference for one of our team."
        cta={{ label: "Book a retreat", href: "/bookings" }}
        secondary={{ label: "Meet the team", href: "/about-us#meet-the-team" }}
      />
    </>
  );
}
