import Link from "next/link";

type Variant = "leaf" | "earth" | "light" | "ghost" | "ghost-light";

const styles: Record<Variant, string> = {
  leaf: "bg-leaf text-earth hover:bg-earth hover:text-white",
  earth: "bg-earth text-white hover:bg-leaf hover:text-earth",
  light: "bg-white text-earth hover:bg-leaf hover:text-earth",
  ghost: "border border-earth/30 text-earth hover:border-earth hover:bg-earth hover:text-white",
  "ghost-light": "border border-white/50 text-white hover:bg-white hover:text-earth",
};

export default function Button({
  href,
  children,
  variant = "leaf",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = /^https?:\/\//.test(href);
  const cls = `group inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-[0.8125rem] uppercase tracking-[0.18em] transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
        <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
