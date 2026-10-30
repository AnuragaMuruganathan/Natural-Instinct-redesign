import Image from "next/image";
import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { socialIcon } from "@/components/ui/Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-earth text-white/80">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-12 md:gap-x-10 md:gap-y-0 md:py-7">
        <div className="col-span-2 md:col-span-5">
          <Image src="/images/brand/logo-white.png" alt="Natural Instinct Healing" width={719} height={209} className="h-auto w-52 md:w-40" />
          <p className="mt-4 max-w-sm text-white/70 md:mt-3 md:max-w-md md:text-[0.95rem]">
            Fasting, detox and healing retreats for body, mind and spirit — since 2011.
          </p>
          <div className="mt-5 flex gap-2 md:mt-4">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 md:h-9 md:w-9 transition-colors hover:border-leaf hover:bg-leaf hover:text-earth"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <h2 className="text-[0.8125rem] uppercase tracking-[0.22em] text-leaf">{col.title}</h2>
            <ul className="mt-2 space-y-0 text-[0.95rem] md:mt-1.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  {l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center md:min-h-7 transition-colors hover:text-white"
                    >
                      {l.label}
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  ) : (
                    <Link href={l.href} className="inline-flex min-h-11 items-center md:min-h-7 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="hidden md:col-span-1 md:block" />
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-4 text-sm md:py-3 text-white/65 md:flex-row md:items-center md:justify-between">
          <p>Copyright © 2011 – {new Date().getFullYear()} Natural Instinct Healing</p>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
