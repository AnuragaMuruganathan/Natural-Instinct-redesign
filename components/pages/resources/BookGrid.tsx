import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export type Book = { title: string; author: string; cover: string; text: string; href?: string };

/** Tidy cover shelf: every cover sits whole (object-contain) on a sand plate, with title, author and a one-line note. */
export default function BookGrid({ books, title, intro }: { books: Book[]; title?: string; intro?: string }) {
  return (
    <section className="bg-paper section">
      <div className="container-x">
        {title && (
          <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
            <h2 className="h-xl max-w-2xl uppercase">{title}</h2>
            {intro && <p className="max-w-md text-earth/70">{intro}</p>}
          </div>
        )}
        <Stagger className="grid grid-cols-1 gap-x-4 gap-y-10 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" gap={0.05}>
          {books.map((b) => {
            const inner = (
              <>
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-sand">
                  <Image
                    src={b.cover}
                    alt={`${b.title} cover`}
                    fill
                    sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, (min-width:420px) 50vw, 100vw"
                    className="object-contain p-5 drop-shadow-[0_10px_18px_rgba(51,35,20,0.25)] transition-transform duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03] md:p-7"
                  />
                </div>
                <h3 className="mt-4 text-[1.1rem] leading-snug transition-colors group-hover:text-leaf-deep">{b.title}</h3>
                <p className="mt-1 text-[0.8125rem] uppercase tracking-[0.16em] text-earth/75">{b.author}</p>
                <p className="mt-2 text-[0.95rem] text-earth/75">{b.text}</p>
                {b.href && (
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 text-[0.8125rem] uppercase tracking-[0.2em] text-leaf-deep">
                    Find the book
                    <span className="sr-only"> (opens in new tab)</span>
                    <svg aria-hidden width="16" height="10" viewBox="0 0 18 10" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                      <path d="M0 5h16m0 0L12 1m4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                  </span>
                )}
              </>
            );
            return (
              <StaggerItem key={b.title} className="h-full">
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
                    {inner}
                  </a>
                ) : (
                  <div className="group flex h-full flex-col">{inner}</div>
                )}
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
