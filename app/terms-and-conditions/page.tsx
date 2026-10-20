import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Prose from "@/components/sections/Prose";
import FeatureGrid from "@/components/sections/FeatureGrid";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Program policies, disclaimer, and travel & cancellation policy for Natural Instinct Wellbeing retreats and programs.",
};

const jump = [
  { id: "program-policies", label: "Program policies" },
  { id: "disclaimer", label: "Disclaimer" },
  { id: "travel", label: "Travel & cancellation" },
  { id: "guest-cancellation", label: "Guest cancellation" },
  { id: "our-cancellation", label: "Our cancellation policy" },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        size="short"
        image="/images/2013/12/IMG_2728.jpg"
        position="center 100%"
        title="Terms & conditions"
        text="No heavy fine print: our conditions are lighter than most retreat venues, yet industry standard."
      />

      <section className="bg-earth text-white">
        <nav aria-label="On this page" className="container-x flex flex-wrap gap-x-2 gap-y-2 py-5">
          {jump.map((j) => (
            <a
              key={j.id}
              href={`#${j.id}`}
              className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-eyebrow uppercase tracking-[0.16em] transition-colors hover:border-leaf hover:bg-leaf hover:text-earth"
            >
              {j.label}
            </a>
          ))}
        </nav>
      </section>

      <Prose title="Our approach">
        <p>
          Our aim is not to weigh our guests down with large amounts of “fine print” paperwork; as such Natural Instinct Wellbeing
          conditions are substantially less than other retreat venues, nonetheless they are industry standard.
        </p>
        <p>
          The entirety of our business relies on providing a safe and supportive space for our guests to rest and heal, so in no way do
          our policies jeopardise the provision of this; rather we are following industry standard requirements as advised to us.
        </p>
      </Prose>

      <div id="program-policies" className="scroll-mt-20">
        <Prose title="Program policies" tone="mist" aside={<p className="mt-4 text-earth/60">You, the client, agree that:</p>}>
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
        </Prose>
      </div>

      <div id="disclaimer" className="scroll-mt-20">
        <Prose title="Disclaimer">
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
        </Prose>
      </div>

      <div id="travel" className="scroll-mt-20">
        <Prose title="Travel & cancellation" tone="mist">
          <p>
            To join the retreat all guests must have travel insurance if traveling abroad. For Bali, be sure that your travel insurance covers
            you for “trip cancellation” and anything else you feel may be necessary (e.g. Volcanic Ash activity); this is your own responsibility.
          </p>
        </Prose>
      </div>

      <div id="guest-cancellation" className="scroll-mt-20">
        <Prose title="Guest cancellation policy">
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
        </Prose>
      </div>

      <FeatureGrid
        cols={4}
        tone="sand"
        items={[
          { title: "More than 90 days", text: "100% of your deposit may be applied as credit to another Retreat." },
          { title: "60 – 89 days", text: "75% of your deposit payment(s) may be applied as credit to another Retreat. You will forfeit 25% of your deposit." },
          { title: "30 – 59 days", text: "50% of your deposit payment(s) may be applied as credit to another Retreat. You will forfeit 50% of your deposit." },
          {
            title: "29 days or less",
            text: "You will forfeit the entire amount paid, i.e. the full retreat amount, as the full balance payment is due no later than 30 days prior to your arrival to the retreat centre.",
          },
        ]}
      />

      <Prose title="Exceptions">
        <p>
          Exceptions to our policy cannot be made for any reason. We do not offer credit for a guest arriving late or leaving early. The
          reasoning for the policies above is that as soon as you secure your room it becomes unavailable for another potential client, which
          impacts upon our client bookings. We hope you understand.
        </p>
      </Prose>

      <div id="our-cancellation" className="scroll-mt-20">
        <Prose title="Natural Instinct Wellbeing cancellation policy" tone="mist">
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
        </Prose>
      </div>

      <CTABand
        image="/images/2013/12/retreat-15-web.jpg"
        title="Questions about a booking?"
        text="We’re happy to talk it through."
        cta={{ label: "Contact us", href: "/contact-us-enquiries" }}
        secondary={{ label: "Bookings", href: "/bookings" }}
      />
    </>
  );
}
