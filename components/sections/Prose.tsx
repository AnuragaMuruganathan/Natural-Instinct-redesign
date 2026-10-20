import { Reveal } from "@/components/motion/Reveal";

/** Two-column text block: heading left, condensed body right. For policy/biography content. */
export default function Prose({
  title,
  children,
  tone = "paper",
  aside,
}: {
  title: string;
  children: React.ReactNode;
  tone?: "paper" | "mist";
  aside?: React.ReactNode;
}) {
  return (
    <section className={`${tone === "mist" ? "bg-mist" : "bg-paper"} section`}>
      <div className="container-x grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <h2 className="h-lg uppercase">{title}</h2>
            {aside}
          </div>
        </div>
        <Reveal className="prose-nih text-earth/80 md:col-span-8 lg:col-span-7">{children}</Reveal>
      </div>
    </section>
  );
}
