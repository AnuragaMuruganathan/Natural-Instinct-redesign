import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import SplitFeature from "@/components/sections/SplitFeature";
import CTABand from "@/components/sections/CTABand";
import Button from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { formatDate, getPosts } from "@/lib/wp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Lean In Podcast",
  description:
    "Lean In explores ordinary people’s extraordinary lives through honest storytelling, with Kate and Pat Reardon and guests, plus ‘Your Space’ guided moments of calm.",
};

const platforms = [
  { name: "Apple Podcasts", badge: "/images/2019/10/itunes-logo-1.png", href: "https://podcasts.apple.com/au/podcast/lean-in/id1481421085" },
  { name: "Spotify", badge: "/images/2019/10/spotify-logo-png-file-spotify-badge-large-png-1280.png", href: "https://open.spotify.com/show/3XkQRysFjPrYqdwIBX7XI4" },
];

/** Episodes listed on the original page; used if the live feed can't be reached. */
const fallbackEpisodes = [
  { slug: "lean-in-41-consciousness-rising-stepping-boldly-into-the-full-expression-of-yourself-with-nadine-mcneil", title: "Lean In 42: Consciousness Rising; Stepping boldly into the full expression of yourself with Nadine McNeil", date: "2020-08-30" },
  { slug: "your-space-episode-42-releasing-overwhelm", title: "Your Space Episode 41: Releasing Overwhelm", date: "2020-08-16" },
  { slug: "lean-in-40-authenticity-finding-your-own-way-and-reaching-your-fullest-potential-with-chris-dufey", title: "Lean In 40: Authenticity; Finding your own way and reaching your fullest potential with Chris Dufey", date: "2020-08-02" },
  { slug: "lean-in-39-survival-one-brave-mans-unbelievable-story-of-survival-with-abdi-aden", title: "Lean In 39: Survival. One brave man’s unbelievable story of survival with Abdi Aden", date: "2020-07-19" },
  { slug: "lean-in-38-acceptance-it-is-perfectly-ok-to-not-be-ok-with-clare-boyd", title: "Lean In 38: Acceptance; It is perfectly ok to not be ok with Clare Boyd", date: "2020-07-05" },
  { slug: "your-space-episode-37-expression", title: "Your Space Episode 37: Expression", date: "2020-06-21" },
];

function splitTitle(t: string) {
  const m = t.match(/^((?:Lean In|Your Space)(?: Episode)? \d+)\s*[:.]\s*(.+)$/i);
  return m ? { num: m[1], name: m[2] } : { num: "", name: t };
}

export default async function LeanInPage() {
  const posts = await getPosts(24);
  const live = posts.filter((p) => /^(lean in|your space)/i.test(p.title)).slice(0, 10);
  const episodes = live.length ? live.map((p) => ({ slug: p.slug, title: p.title, date: p.date })) : fallbackEpisodes;

  return (
    <>
      <PageHero
        variant="split"
        image="/images/2020/05/shutterstock_311457725-scaled.jpg"
        position="center 40%"
        eyebrow="Podcast · Lean In & Your Space"
        title="Lean In podcast"
        text="Ordinary people’s extraordinary lives: honest stories of change and growth with Kate, Pat and guests."
      />

      <section className="bg-earth text-white">
        <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <h2 className="h-lg max-w-sm uppercase">Subscribe on your favourite platform</h2>
          <ul className="grid grid-cols-2 gap-3">
            {platforms.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lean In on ${p.name}`}
                  className="flex h-16 w-full items-center justify-center rounded-sm bg-white px-4 transition-transform duration-300 hover:-translate-y-0.5 sm:w-44"
                >
                  <Image src={p.badge} alt="" width={246} height={90} className="h-auto max-h-12 w-auto" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SplitFeature
        image="/images/2019/09/LI-Blog-Header.jpg"
        imageAlt="Kate Reardon, host of Lean In"
        position="75% center"
        title="Partners in life and podcasting"
        text="Kate is joined by her best mate and husband Pat, who breaks each story down into ways you can bring it into your own day-to-day life."
        bullets={["Honest storytelling", "Super real & relatable", "Less show, more soul", "Emotional, physical, mental & spiritual change"]}
        tone="mist"
      />

      <SplitFeature
        image="/images/2020/03/support.jpg"
        title="Your Space"
        text="After each episode, Kate guides a special place just for you: an embodied moment of calm to unwind, reflect and be nurtured."
        bullets={["Intuitive, easy meditations", "Emotional processes", "Guided visualisations", "The occasional blunt truth"]}
        reverse
        tone="sand"
      />

      <section className="bg-paper section">
        <div className="container-x">
          <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
            <h2 className="h-xl uppercase">Lean In & Your Space episodes</h2>
            <Button href="/blog" variant="ghost" className="self-start md:self-auto">All episodes</Button>
          </div>
          <Stagger className="border-t border-earth/15" gap={0.04}>
            {episodes.map((e) => {
              const { num, name } = splitTitle(e.title);
              const ys = /^your space/i.test(e.title);
              return (
                <StaggerItem key={e.slug}>
                  <Link href={`/blog/${e.slug}`} className="group grid items-baseline gap-2 border-b border-earth/15 py-5 md:grid-cols-12 md:gap-6">
                    <span className={`text-eyebrow uppercase tracking-[0.18em] md:col-span-3 ${ys ? "text-earth-soft" : "text-leaf-deep"}`}>{num || (ys ? "Your Space" : "Lean In")}</span>
                    <span className="text-[1.15rem] leading-snug transition-colors group-hover:text-leaf-deep md:col-span-7 md:text-[1.25rem]">{name}</span>
                    <time dateTime={e.date} className="text-[0.9rem] text-earth/60 md:col-span-2 md:text-right">{formatDate(e.date)}</time>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <CTABand
        image="/images/2013/12/retreat-17-web.jpg"
        title="All you need to do is lean in and listen"
        cta={{ label: "Apple Podcasts", href: platforms[0].href }}
        secondary={{ label: "Spotify", href: platforms[1].href }}
      />
    </>
  );
}
