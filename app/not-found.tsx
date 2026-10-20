import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

const links = [
  { label: "Bookings", href: "/bookings" },
  { label: "Bali retreat centre", href: "/bali-retreat-centre" },
  { label: "Services", href: "/services" },
  { label: "Articles", href: "/blog" },
  { label: "Contact", href: "/contact-us-enquiries" },
];

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[82svh] overflow-hidden bg-earth text-white">
      <Photo src="/images/2012/01/optin-bottom-bg.jpg" alt="" priority />
      <div className="absolute inset-0 bg-gradient-to-t from-earth/90 via-earth/60 to-earth/50" />
      <div className="container-x relative z-10 flex w-full flex-col justify-end gap-8 pb-14 pt-36 md:pb-20">
        <h1 className="display max-w-4xl uppercase">This path wandered off</h1>
        <p className="lede max-w-xl text-white/85">The page you’re looking for has moved or no longer exists. Let’s get you back on track.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/">Back home</Button>
          <Button href="/retreats" variant="ghost-light">Explore retreats</Button>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center text-[0.8rem] uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-leaf">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
