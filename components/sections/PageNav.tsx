"use client";

import { useEffect, useState } from "react";

/**
 * Sticky in-page navigation for long pages. Sits just under the fixed header,
 * highlights the section in view and scrolls horizontally on phones.
 */
export default function PageNav({
  items,
  cta,
  label = "On this page",
}: {
  items: { id: string; label: string }[];
  cta?: { label: string; href: string };
  label?: string;
}) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const external = cta && /^https?:/.test(cta.href);

  return (
    <nav aria-label={label} className="sticky top-[72px] z-40 border-b border-earth/10 bg-paper/95 backdrop-blur-md md:top-[84px]">
      <div className="container-x flex items-center gap-6">
        <ul className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((i) => (
            <li key={i.id} className="shrink-0">
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "location" : undefined}
                className={`relative flex h-12 items-center px-3 text-eyebrow uppercase tracking-[0.16em] transition-colors md:h-14 ${
                  active === i.id ? "text-earth" : "text-earth/60 hover:text-earth"
                }`}
              >
                {i.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-leaf transition-transform duration-300 ${active === i.id ? "scale-x-100" : "scale-x-0"}`}
                />
              </a>
            </li>
          ))}
        </ul>
        {cta && (
          <a
            href={cta.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="hidden h-10 shrink-0 items-center rounded-full bg-earth px-5 text-eyebrow uppercase tracking-[0.16em] text-white transition-colors hover:bg-leaf hover:text-earth sm:inline-flex"
          >
            {cta.label}
            {external && <span className="sr-only"> (opens in new tab)</span>}
          </a>
        )}
      </div>
    </nav>
  );
}
