import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import PostGrid from "@/components/pages/blog/PostGrid";
import CTABand from "@/components/sections/CTABand";
import Button from "@/components/ui/Button";
import { getPosts } from "@/lib/wp";
import { LIVE } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Articles",
  description: "Articles, Lean In podcast episodes and Your Space meditations from Natural Instinct Healing — the what, how and why of detox and holistic health.",
};

export default async function BlogPage() {
  const posts = await getPosts(24);
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2013/12/retreat-5-web.jpg"
        imageAlt="Day bed looking out to the palms"
        title="Articles & episodes"
        text="Stories, tools and podcast episodes on detox, healing and coming back home to yourself."
        ctas={[{ label: "Lean In podcast", href: "/lean-in" }]}
      />
      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <section className="bg-paper section">
          <div className="container-x grid gap-6 md:grid-cols-12">
            <h2 className="h-xl uppercase md:col-span-5">Articles are resting</h2>
            <div className="md:col-span-6 md:col-start-7">
              <p className="lede text-earth/75">We couldn’t load the latest articles just now. Please try again shortly, or read them on our current site.</p>
              <div className="mt-6">
                <Button href={`${LIVE}/blog/`} variant="earth">Read on our site</Button>
              </div>
            </div>
          </div>
        </section>
      )}
      <CTABand
        image="/images/2012/01/optin-bottom-bg.jpg"
        title="Free 5 day detox challenge"
        text="Kick-start your health from home with our free guided challenge."
        cta={{ label: "Sign up here", href: "/5-day-detox-challenge" }}
        secondary={{ label: "Explore retreats", href: "/retreats" }}
      />
    </>
  );
}
