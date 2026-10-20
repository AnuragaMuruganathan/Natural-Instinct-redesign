"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, type NavGroup, type NavLink } from "@/lib/site";
import { getLenis } from "@/components/motion/SmoothScroll";
import { useCart } from "@/components/store/CartProvider";

/** Cart icon with item count. Hidden until the saved cart is read, so the badge never flickers. */
function CartLink({ className = "" }: { className?: string }) {
  const { count, ready } = useCart();
  const label = ready && count ? `Cart, ${count} item${count === 1 ? "" : "s"}` : "Cart";
  return (
    <Link href="/store/cart" aria-label={label} className={`relative flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70 ${className}`}>
      <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
      {ready && count > 0 && (
        <span aria-hidden className="absolute right-0.5 top-0.5 flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full bg-leaf px-1 text-[0.7rem] leading-none text-earth tabular-nums">
          {count}
        </span>
      )}
    </Link>
  );
}

function A({ link, className, onClick }: { link: NavLink; className?: string; onClick?: () => void }) {
  const ext = link.external || /^https?:/.test(link.href);
  return ext ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {link.label}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  ) : (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const focusFirstOnOpen = useRef(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  // Mobile menu: modal behaviour (scroll lock, inert background, focus management).
  useEffect(() => {
    if (!mobile) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const lenis = getLenis();
    lenis?.stop();
    const background = [document.getElementById("main"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    background.forEach((el) => el.setAttribute("inert", ""));

    const raf = requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobile(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const items = [
        toggleRef.current,
        ...Array.from(menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)),
      ].filter((el): el is HTMLElement => !!el && el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (!current || !items.includes(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      background.forEach((el) => el.removeAttribute("inert"));
      getLenis()?.start();
    };
  }, [mobile]);

  // Desktop mega panel opened via keyboard (ArrowDown): move focus to its first link.
  useEffect(() => {
    if (!open || !focusFirstOnOpen.current) return;
    focusFirstOnOpen.current = false;
    const raf = requestAnimationFrame(() => {
      panels.current[open]?.querySelector<HTMLElement>("a[href]")?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [open]);

  const solid = (scrolled || open !== null) && !mobile;
  // Over a photo hero the transparent header is white; over a light hero (data-hero="light") it is dark.
  const overLight = !solid && !mobile;
  const tone = solid ? "text-earth" : overLight ? "text-white light-hero:text-earth" : "text-white";

  const enter = (label: string) => {
    clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const onTriggerKey = (e: ReactKeyboardEvent<HTMLButtonElement>, label: string) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      clearTimeout(closeTimer.current);
      if (open === label) {
        panels.current[label]?.querySelector<HTMLElement>("a[href]")?.focus();
      } else {
        focusFirstOnOpen.current = true;
        setOpen(label);
      }
    }
  };

  const onGroupKey = (e: ReactKeyboardEvent<HTMLDivElement>, label: string) => {
    if (e.key === "Escape" && open === label) {
      e.preventDefault();
      setOpen(null);
      triggers.current[label]?.focus();
    }
  };

  const onGroupBlur = (e: React.FocusEvent<HTMLDivElement>, label: string) => {
    const next = e.relatedTarget as Node | null;
    if (next && e.currentTarget.contains(next)) return;
    setOpen((cur) => (cur === label ? null : cur));
  };

  const navItem =
    "flex h-12 items-center px-3 text-[0.95rem] uppercase tracking-[0.16em] [-webkit-text-stroke:0.4px_currentColor] xl:px-4 xl:text-[1.05rem] transition-opacity hover:opacity-70";

  const panel = (g: NavGroup) => (
    <motion.div
      key="panel"
      id={`mega-${slug(g.label)}`}
      ref={(el: HTMLDivElement | null) => {
        panels.current[g.label] = el;
      }}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-[84px] hidden border-t border-earth/10 bg-paper text-earth shadow-[0_30px_60px_-30px_rgba(51,35,20,0.35)] lg:block"
    >
      <div className="container-x grid grid-cols-12 gap-10 py-8">
        <div className="col-span-3">
          <Link href={g.href} className="h-lg block hover:text-leaf-deep">
            {g.label}
          </Link>
        </div>
        <ul className="col-span-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          {g.links.map((l) => (
            <li key={l.href}>
              <A
                link={l}
                onClick={() => setOpen(null)}
                className="group block border-b border-earth/10 py-3 transition-colors hover:border-leaf"
              />
              {l.note && <span className="sr-only">{l.note}</span>}
            </li>
          ))}
        </ul>
        {g.image && (
          <div className="relative col-span-4 aspect-[16/9] overflow-hidden rounded-sm">
            <Image src={g.image} alt="" fill sizes="30vw" className="object-cover" />
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${
        solid ? "bg-paper/95 shadow-[0_1px_0_rgba(51,35,20,0.08)] backdrop-blur-md" : "bg-transparent"
      } ${tone}`}
      onMouseLeave={leave}
    >
      <div className="container-x relative z-10 flex h-[72px] items-center justify-between gap-3 md:h-[84px] md:gap-6">
        <Link href="/" aria-label="Natural Instinct Healing — home" className="relative flex shrink-0 items-center gap-3">
          {solid ? (
            <Image src="/images/brand/mark.png" alt="" width={125} height={120} className="h-9 w-auto md:h-10" priority />
          ) : (
            <>
              <Image
                src="/images/brand/mark-white.png"
                alt=""
                width={125}
                height={120}
                className={`h-9 w-auto md:h-10 ${overLight ? "light-hero:hidden" : ""}`}
                priority
              />
              {overLight && (
                <Image src="/images/brand/mark.png" alt="" width={125} height={120} className="hidden h-9 w-auto light-hero:block md:h-10" />
              )}
            </>
          )}
          <span className="text-[1.05rem] leading-none tracking-[0.02em] md:text-[1.2rem]">Natural Instinct Healing</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((g) =>
            g.links.length ? (
              <div
                key={g.label}
                onMouseEnter={() => enter(g.label)}
                onKeyDown={(e) => onGroupKey(e, g.label)}
                onBlur={(e) => onGroupBlur(e, g.label)}
              >
                <button
                  type="button"
                  ref={(el) => {
                    triggers.current[g.label] = el;
                  }}
                  aria-expanded={open === g.label}
                  aria-controls={`mega-${slug(g.label)}`}
                  onClick={() => {
                    clearTimeout(closeTimer.current);
                    setOpen(open === g.label ? null : g.label);
                  }}
                  onKeyDown={(e) => onTriggerKey(e, g.label)}
                  className={`${navItem} gap-2`}
                >
                  {g.label}
                  <svg aria-hidden width="11" height="7" viewBox="0 0 9 6" className={`transition-transform duration-300 ${open === g.label ? "rotate-180" : ""}`}>
                    <path d="m1 1 3.5 3.5L8 1" stroke="currentColor" fill="none" strokeWidth="1.2" />
                  </svg>
                </button>
                <AnimatePresence>{open === g.label && panel(g)}</AnimatePresence>
              </div>
            ) : (
              <A key={g.label} link={g} className={navItem} />
            ),
          )}
          <CartLink className="ml-2" />
          <Link
            href="/bookings"
            onMouseEnter={leave}
            className={`ml-2 inline-flex h-12 items-center rounded-full px-7 text-[0.9rem] uppercase tracking-[0.16em] xl:text-[0.95rem] transition-colors duration-300 ${
              solid
                ? "bg-leaf text-earth hover:bg-earth hover:text-white"
                : "bg-white text-earth hover:bg-leaf hover:text-earth light-hero:bg-leaf light-hero:hover:bg-earth light-hero:hover:text-white"
            }`}
          >
            Book now
          </Link>
        </nav>

        <div className="relative z-10 flex items-center gap-1 lg:hidden">
        {!mobile && <CartLink />}
        <button
          ref={toggleRef}
          type="button"
          className="relative z-10 flex h-11 w-11 items-center justify-center"
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile((m) => !m)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ${mobile ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300 ${mobile ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </span>
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-lenis-prevent
            className="fixed inset-0 top-0 flex flex-col overflow-y-auto overscroll-contain bg-earth px-5 pb-10 pt-24 text-white lg:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((g, i) => (
                <motion.li
                  key={g.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/10"
                >
                  {g.links.length ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-4 text-left text-3xl"
                        aria-expanded={mobileGroup === g.label}
                        aria-controls={`mobile-${slug(g.label)}`}
                        onClick={() => setMobileGroup(mobileGroup === g.label ? null : g.label)}
                      >
                        {g.label}
                        <span aria-hidden className={`text-leaf transition-transform duration-300 ${mobileGroup === g.label ? "rotate-45" : ""}`}>+</span>
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileGroup === g.label && (
                          <motion.ul
                            id={`mobile-${slug(g.label)}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            {g.links.map((l) => (
                              <li key={l.href}>
                                <A
                                  link={l}
                                  onClick={() => setMobile(false)}
                                  className="flex min-h-11 items-center pl-1 text-white/80 hover:text-leaf"
                                />
                              </li>
                            ))}
                            <li aria-hidden className="h-3" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <A link={g} onClick={() => setMobile(false)} className="block py-4 text-3xl" />
                  )}
                </motion.li>
              ))}
            </ul>
            <Link
              href="/bookings"
              onClick={() => setMobile(false)}
              className="mt-8 inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-leaf text-sm uppercase tracking-[0.2em] text-earth"
            >
              Book now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
