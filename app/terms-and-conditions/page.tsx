import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import CTABand from "@/components/sections/CTABand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Program policies, disclaimer, and travel & cancellation policy for Natural Instinct Wellbeing retreats and programs.",
};

const contents = [
  { id: "approach", label: "Our approach" },
  { id: "program-policies", label: "Program policies" },
  { id: "disclaimer", label: "Disclaimer" },
  { id: "travel", label: "Travel & cancellation" },
  { id: "guest-cancellation", label: "Guest cancellation" },
  { id: "exceptions", label: "Exceptions" },
  { id: "our-cancellation", label: "Our cancellation policy" },
];

const schedule = [
  { when: "More than 90 days", text: "100% of your deposit may be applied as credit to another Retreat." },
  { when: "60 – 89 days", text: "75% of your deposit payment(s) may be applied as credit to another Retreat. You will forfeit 25% of your deposit." },
  { when: "30 – 59 days", text: "50% of your deposit payment(s) may be applied as credit to another Retreat. You will forfeit 50% of your deposit." },
  {
    when: "29 days or less",
    text: "You will forfeit the entire amount paid, i.e. the full retreat amount, as the full balance payment is due no later than 30 days prior to your arrival to the retreat centre.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        variant="split"
        image="/images/2013/12/IMG_2728.jpg"
        position="center 100%"
        imageAlt="The Ubud retreat centre"
        title="Terms & conditions"
        text="No heavy fine print: our conditions are lighter than most retreat venues, yet industry standard."
      />

      <section className="section bg-paper">
        <div className="container-x grid gap-10 md:grid-cols-12 md:gap-12">
          <aside className="md:col-span-4 lg:col-span-3">
            <div className="md:sticky md:top-28">
              <nav aria-label="On this page">
                <p className="text-eyebrow uppercase tracking-[0.2em] text-earth/60">Contents</p>
                <ol className="mt-3 flex flex-wrap gap-2 md:flex-col md:gap-0 md:border-t md:border-earth/15">
                  {contents.map((c, i) => (
                    <li key={c.id} className="md:border-b md:border-earth/15">
                      <a
                        href={`#${c.id}`}
                        className="flex min-h-11 items-center gap-4 rounded-full border border-earth/20 px-4 transition-colors hover:border-earth hover:bg-earth hover:text-white md:rounded-none md:border-0 md:px-0 md:py-3 md:hover:bg-transparent md:hover:text-leaf-deep"
                      >
                        <span className="hidden text-sm tabular-nums text-earth/50 md:inline">{String(i + 1).padStart(2, "0")}</span>
                        <span>{c.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="mt-8 hidden rounded-sm bg-mist p-5 md:block">
                <p className="text-earth/75">
                  Questions about a clause? Email{" "}
                  <a href={`mailto:${site.email}`} className="break-words text-leaf-deep underline underline-offset-4">
                    {site.email}
                  </a>{" "}
                  or see the{" "}
                  <Link href="/faq" className="text-leaf-deep underline underline-offset-4">
                    FAQ
                  </Link>
                  .
                </p>
              </div>
            </div>
          </aside>

          <div className="max-w-[68ch] space-y-12 md:col-span-8 md:space-y-16 lg:col-span-8 lg:col-start-5">
            <article id="approach" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">01</span>
                <h2 className="h-lg uppercase">Our approach</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <p>
                  Our aim is not to weigh our guests down with large amounts of “fine print” paperwork; as such Natural Instinct Wellbeing
                  conditions are substantially less than other retreat venues, nonetheless they are industry standard.
                </p>
                <p>
                  The entirety of our business relies on providing a safe and supportive space for our guests to rest and heal, so in no way do
                  our policies jeopardise the provision of this; rather we are following industry standard requirements as advised to us.
                </p>
              </div>
            </article>

            <article id="program-policies" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">02</span>
                <h2 className="h-lg uppercase">Program policies</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <p>You, the client, agree that:</p>
                <ul>
                  <li>
                    The personal information provided to Natural Instinct Wellbeing (the Group of companies being Natural Instinct Healing Pty Ltd;
                    Natural Instinct Enterprises Pte. Ltd.; and PT. Natural Instinct Healing) is true to the best of my knowledge.
                  </li>
                  <li>
                    I authorise my consultation fee and treatment remedies to be paid directly to Natural Instinct Wellbeing, and recognise the
                    program is <strong>non-refundable once I have started the program</strong>.
                  </li>
                  <li>I will advise Natural Health Practitioners accordingly if any changes are made to my prescribed medications.</li>
                  <li>I understand that failure to disclose all medical and psychological conditions could mean termination of my program at any point in time.</li>
                  <li>I give my permission for my health history to be kept on file for the purpose of natural health care planning and prescribing.</li>
                  <li>
                    To the best of my ability all the information I have/will provide to Natural Instinct Wellbeing during consultations is true and
                    an accurate representation of my health.
                  </li>
                  <li>I understand that I am the one responsible for my own health whilst on the program and practitioners are here to support me only.</li>
                  <li>
                    I understand that Natural Instinct Wellbeing’s programs may not be suitable for guests with certain conditions, and failure to
                    disclose details regarding the conditions outlined below prior to booking may result in the termination of the booking (and
                    subsequent loss of funds as outlined within the cancellation policy).
                  </li>
                </ul>
                <h3>Conditions including, but not limited to</h3>
                <p>
                  Pregnancy/Breast Feeding; Diabetes; Blood Sugar Imbalances; Colon Disease; Heart Disease; Mental Illness; Eating Disorders;
                  Depression; and/or other conditions of relevance to your current health and wellbeing.
                </p>
                <p>I am ready to embark on a transformational journey: to experience, embrace, and evolve my health and well being!</p>
              </div>
            </article>

            <article id="disclaimer" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">03</span>
                <h2 className="h-lg uppercase">Disclaimer</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <ul>
                  <li>I understand that Natural Health practitioners are not medical Doctors, and “Natural Instinct Wellbeing” is not a medical practice.</li>
                  <li>
                    I acknowledge that Natural Instinct Wellbeing are not performing the program content required of our clients; but are instead
                    the supplier of accommodation, support, and auxiliary services at the client’s request.
                  </li>
                  <li>
                    I agree that Natural Instinct Wellbeing will not be liable to the client in respect to any damage, loss or injury of whatsoever
                    nature or kind, however caused, whether by our negligence, or the negligence of one of our workers, their servants or agents or
                    otherwise, which may be suffered or incurred, whether directly or indirectly, in respect of the services provided under these
                    conditions of assignment.
                  </li>
                </ul>
              </div>
            </article>

            <article id="travel" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">04</span>
                <h2 className="h-lg uppercase">Travel &amp; cancellation</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <p>
                  To join the retreat all guests must have travel insurance if traveling abroad. For Bali, be sure that your travel insurance covers
                  you for “trip cancellation” and anything else you feel may be necessary (e.g. Volcanic Ash activity); this is your own responsibility.
                </p>
              </div>
            </article>

            <article id="guest-cancellation" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">05</span>
                <h2 className="h-lg uppercase">Guest cancellation policy</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <ul>
                  <li>Bookings are held with a <strong>25% non-refundable deposit</strong>.</li>
                  <li>
                    Full Balance of your retreat monies is due no less than 30 days before commencement date of your retreat. If booking is made
                    closer than 30 days, full payment is due on booking. If the full balance is not received within 30 days prior to your retreat
                    date Natural Instinct Wellbeing reserve the right to cancel your booking and make the room available to other guest enquiries.
                  </li>
                  <li>
                    If you cancel your trip, Natural Instinct Wellbeing does not offer refunds. A portion of your payment may be used as credit for
                    another retreat to be taken within 12 months of your original retreat date, subject to room availability. We will also gladly
                    transfer your credit to another guest to join on your original retreat date.
                  </li>
                </ul>
                <h3>Cancellation schedule</h3>
                <p>Depending on when you cancel, cancellation penalties may apply. Fees are determined by the schedule below.</p>
              </div>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-sm bg-earth/15 sm:grid-cols-2">
                {schedule.map((row) => (
                  <div key={row.when} className="bg-sand p-5 md:p-6">
                    <dt className="text-eyebrow uppercase tracking-[0.18em] text-leaf-deep">{row.when}</dt>
                    <dd className="mt-2 text-[0.98rem] text-earth/80">{row.text}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article id="exceptions" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">06</span>
                <h2 className="h-lg uppercase">Exceptions</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <p>
                  Exceptions to our policy cannot be made for any reason. We do not offer credit for a guest arriving late or leaving early. The
                  reasoning for the policies above is that as soon as you secure your room it becomes unavailable for another potential client, which
                  impacts upon our client bookings. We hope you understand.
                </p>
              </div>
            </article>

            <article id="our-cancellation" className="scroll-mt-28 border-t border-earth/15 pt-8 first:border-t-0 first:pt-0">
              <div className="mb-5 flex items-baseline gap-4">
                <span className="text-sm tabular-nums text-leaf-deep">07</span>
                <h2 className="h-lg uppercase">Natural Instinct Wellbeing cancellation policy</h2>
              </div>
              <div className="prose-nih text-earth/80">
                <p>
                  While program cancellations are extremely rare, if Natural Instinct Wellbeing must cancel a booked retreat date for any reason, you
                  may transfer your full retreat payment to another retreat, or you may request a full refund of your payments to us, constituting a
                  full settlement.
                </p>
                <p>
                  Natural Instinct Wellbeing is not responsible for your expenses incurred in preparation for any canceled retreat, such as airline
                  tickets, loss of work, and/or other costs associated with preparing for your trip. Your travel insurance will cover any potential
                  losses.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <CTABand
        tone="sand"
        title="Questions about a booking?"
        text="We’re happy to talk it through."
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "Bookings", href: "/bookings" }}
      />
    </>
  );
}
