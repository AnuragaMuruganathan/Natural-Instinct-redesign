import Photo from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The original "request a retreat info brochure" AWeber form (list "balienquiry"),
 * posting to AWeber exactly as the live page does.
 */
export default function BrochureForm({ title, text, image }: { title: string; text?: string; image: string }) {
  return (
    <section id="book-now" className="grid bg-earth text-white md:min-h-[520px] md:grid-cols-2">
      <div className="relative min-h-[280px] overflow-hidden">
        <Photo src={image} alt="" sizes="(min-width:768px) 50vw, 100vw" />
      </div>
      <div className="flex items-center">
        <Reveal className="w-full px-5 py-12 md:px-12 md:py-16 lg:px-20">
          <h2 className="h-xl uppercase">{title}</h2>
          {text && <p className="lede mt-5 max-w-lg text-white/75">{text}</p>}
          <form
            action="https://www.aweber.com/scripts/addlead.pl"
            method="post"
            acceptCharset="UTF-8"
            className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2"
          >
            <input type="hidden" name="meta_web_form_id" value="44446446" />
            <input type="hidden" name="meta_split_id" value="" />
            <input type="hidden" name="listname" value="balienquiry" />
            <input type="hidden" name="redirect" value="https://naturalinstincthealing.com/confirmation-page/" />
            <input type="hidden" name="meta_redirect_onlist" value="https://naturalinstincthealing.com/already-one-tribe/" />
            <input type="hidden" name="meta_adtracking" value="Bali_program_pages_embedded" />
            <input type="hidden" name="meta_message" value="1" />
            <input type="hidden" name="meta_required" value="name,email" />
            <label className="sr-only" htmlFor="bf-name">First name</label>
            <input
              id="bf-name"
              name="name"
              type="text"
              required
              autoComplete="given-name"
              placeholder="Your first name"
              className="min-h-12 rounded-full border border-white/25 bg-white/5 px-5 text-base text-white placeholder:text-white/65 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/50"
            />
            <label className="sr-only" htmlFor="bf-email">Email</label>
            <input
              id="bf-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your best email"
              className="min-h-12 rounded-full border border-white/25 bg-white/5 px-5 text-base text-white placeholder:text-white/65 focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/50"
            />
            <button
              type="submit"
              className="min-h-12 rounded-full bg-leaf px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-earth transition-colors duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:col-span-2"
            >
              Send me the brochure
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
