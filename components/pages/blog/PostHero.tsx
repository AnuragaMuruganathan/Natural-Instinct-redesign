import Image from "next/image";
import Link from "next/link";

/** Dark band with title + meta beside the post's own image (shown whole: many carry baked-in artwork). */
export default function PostHero({ title, date, kind, image }: { title: string; date: string; kind: string; image: string }) {
  return (
    <section className="bg-earth text-white">
      <div className="container-x grid items-end gap-8 pb-12 pt-32 md:grid-cols-12 md:gap-12 md:pb-16 md:pt-40">
        <div className="md:col-span-6">
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-eyebrow uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-leaf">
            <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none"><path d="M18 5H2m0 0 4-4M2 5l4 4" stroke="currentColor" strokeWidth="1.3" /></svg>
            All articles
          </Link>
          <h1 className="mt-4 text-[clamp(2rem,4.2vw,3.6rem)] uppercase leading-[1.02] tracking-[-0.015em]">{title}</h1>
          <p className="mt-6 text-eyebrow uppercase tracking-[0.18em] text-white/75">
            <span className="text-leaf">{kind}</span> · {date}
          </p>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-white/5 md:col-span-6">
          <Image src={image} alt="" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
