import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostHero from "@/components/pages/blog/PostHero";
import PostBody from "@/components/pages/blog/PostBody";
import PostGrid, { postImage, postKind } from "@/components/pages/blog/PostGrid";
import CTABand from "@/components/sections/CTABand";
import Button from "@/components/ui/Button";
import { formatDate, getPost, getPosts } from "@/lib/wp";

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt.slice(0, 160) || undefined,
    openGraph: { type: "article", images: post.image ? [post.image] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const more = (await getPosts(12)).filter((p) => p.slug !== post.slug).slice(0, 3);
  const isPodcast = /^(lean in|your space)/i.test(post.title);

  return (
    <>
      <PostHero title={post.title} date={formatDate(post.date)} kind={postKind(post.title)} image={postImage(post, 0)} />

      <section className="bg-paper section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <PostBody html={post.html} />
          </div>
          <aside className="lg:col-span-4">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              {isPodcast && (
                <div className="rounded-sm bg-mist p-6 md:p-8">
                  <h2 className="text-[1.25rem] uppercase tracking-[0.04em]">Listen to Lean In</h2>
                  <p className="mt-2 text-earth/70">Honest stories of change and growth, plus a ‘Your Space’ moment of calm.</p>
                  <div className="mt-5">
                    <Button href="/lean-in" variant="earth">All episodes</Button>
                  </div>
                </div>
              )}
              <div className="rounded-sm bg-earth p-6 text-white md:p-8">
                <h2 className="text-[1.25rem] uppercase tracking-[0.04em]">Ready for a reset?</h2>
                <p className="mt-2 text-white/75">Award-winning fasting & detox retreats in Bali, Australia and Spain.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href="/retreats">Explore retreats</Button>
                </div>
              </div>
              <div className="rounded-sm border border-earth/15 p-6 md:p-8">
                <h2 className="text-[1.25rem] uppercase tracking-[0.04em]">Talk to us</h2>
                <p className="mt-2 text-earth/70">Questions about your health or our programs? We’d love to chat.</p>
                <div className="mt-5">
                  <Button href="/contact-us-enquiries" variant="ghost">Contact us</Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {more.length > 0 && <PostGrid title="Keep reading" posts={more} tone="mist" />}

      <CTABand
        image="/images/2013/12/retreat-15-web.jpg"
        title="Come back home to yourself"
        text="Join us on retreat in Bali, Australia or Spain."
        cta={{ label: "Explore retreats", href: "/retreats" }}
        secondary={{ label: "All articles", href: "/blog" }}
      />
    </>
  );
}
