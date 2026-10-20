import { formatDate, type Post } from "@/lib/wp";
import PostGridClient, { type PostCard } from "./PostGridClient";

/** Brand photos used when a post has no image of its own. */
export const FALLBACK_IMAGES = [
  "/images/2013/12/retreat-15-web.jpg",
  "/images/2020/03/sage-friedman-HS5CLnQbCOc-unsplash.jpg",
  "/images/2013/12/retreat-4-web.jpg",
  "/images/2020/03/support.jpg",
  "/images/2013/12/retreat-3-web.jpg",
  "/images/2020/05/shutterstock_311457725-scaled.jpg",
];

export const postImage = (p: Post, i: number) => p.image ?? FALLBACK_IMAGES[p.id % FALLBACK_IMAGES.length] ?? FALLBACK_IMAGES[i % FALLBACK_IMAGES.length];

export const postKind = (title: string) =>
  /^lean in/i.test(title) ? "Lean In podcast" : /^your space/i.test(title) ? "Your Space" : "Article";

/** Remove a trailing "…", "...", "[…]" or "[&hellip;]" so line-clamp doesn't add a second ellipsis. */
export const cleanExcerpt = (s: string) =>
  s.replace(/\s*(?:\[\s*(?:…|&hellip;|\.\.\.)\s*\]|&hellip;|…|\.{3})\s*$/u, "").trim();

/** Image-led article cards with kind filters (when several kinds are present) and "Load more". */
export default function PostGrid({
  posts,
  title,
  tone = "paper",
  filters = true,
}: {
  posts: Post[];
  title?: string;
  tone?: "paper" | "mist";
  /** Show All / Articles / Lean In / Your Space chips when the list is long and mixed. */
  filters?: boolean;
}) {
  const cards: PostCard[] = posts.map((p, i) => ({
    id: p.id,
    slug: p.slug,
    date: p.date,
    dateLabel: formatDate(p.date),
    title: p.title,
    excerpt: cleanExcerpt(p.excerpt ?? ""),
    image: postImage(p, i),
    kind: postKind(p.title),
  }));
  return (
    <section className={`${tone === "mist" ? "bg-mist" : "bg-paper"} section`}>
      <div className="container-x">
        {title && <h2 className="h-xl mb-8 uppercase md:mb-10">{title}</h2>}
        <PostGridClient cards={cards} filters={filters} />
      </div>
    </section>
  );
}
