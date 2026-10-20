import type { QA } from "@/components/sections/FAQ";

export type FaqGroup = { title: string; items: QA[] };

/** Condensed from the Divi toggles on the original /faq page. Facts kept as published. */
export const faqGroups: FaqGroup[] = [
  {
    title: "Our retreats",
    items: [
      {
        q: "Are the retreats supervised by qualified health professionals?",
        a: "Yes. Western-qualified retreat hosts and practitioners in natural medicine, naturopathy and nutrition support you throughout — typically two hosts per retreat. Our team has over 15 years’ combined experience working specifically with fasting and detox clients.",
      },
      {
        q: "I’ve found a cheaper retreat — where is the extra value?",
        a: "A qualified practitioner is typically on site 8am–7pm every day; a holistic approach that supports emotional and spiritual health (reiki, emotional cleansing, flower essences); comfortable, tiered accommodation; and workshops, raw food kitchen classes and meditations so you go home with practical tools.",
      },
      {
        q: "How many people are usually on a retreat?",
        a: "There’s no minimum — once your booking is confirmed, your retreat runs. Groups are a maximum of 12 guests, and more often 6–8, so hosts have ample time with each person.",
      },
      {
        q: "Are there set dates?",
        a: "Yes — see Bookings for programs and dates. The 7 & 10 night Fasting Detox and Superfood Cleanse run on all retreat dates; the 14 night Total Transformation runs every 2nd retreat date.",
      },
      {
        q: "Which program should I do?",
        a: "All programs share the same schedule and inclusions except daily food intake; the difference is the depth of detox. Total Transformation eases you into and out of a fast (our ultimate offering). Fasting Detox is our signature deep cleanse — the 10 night is most popular. Superfood Cleanse is a gentler, all-liquid option.",
      },
      {
        q: "Who are your usual guests?",
        a: "People from all walks of life, each with their own reason for coming — there’s no average age or demographic, more an eclectic mix of colourful characters!",
      },
      {
        q: "Do you know who will host my retreat?",
        a: "We can’t guarantee which team members will be on site, only that you’ll have qualified, constant support — typically two retreat hosts. If you have a preference, let us know in your enquiry.",
      },
      {
        q: "Will I have down time?",
        a: "Plenty. Days generally start with yoga or exercise therapy at 8:30am, a workshop every 2nd day at 12pm, then massage, steam or sauna mid-afternoon. A full-time driver is on hand for trips into town.",
      },
    ],
  },
  {
    title: "Health & suitability",
    items: [
      {
        q: "I’m on medication — can I still join a detox program?",
        a: "Usually, yes — rarely has a program been unsuitable due to medication. Tell us the medication, dosage and condition. On day one a naturopath plans when you’ll take it (with a 2–4 hour window away from the bentonite clay shakes). You won’t be asked to stop. This is our experience, not a substitute for your doctor’s advice.",
      },
      {
        q: "I have a specific condition. Is a retreat suitable for me?",
        a: "Describe your condition in as much detail as possible in your enquiry. We’ll ask questions to clarify its status, severity and nature, then give our qualified health opinion.",
      },
      {
        q: "Do you use self-administered enemas or colonic hydrotherapy?",
        a: "Self-administered enemas are part of the program — gentler and less obtrusive. A ‘high colonic’ with a professional therapist at a nearby resort can be arranged as an optional extra.",
      },
      {
        q: "Do you treat guests with a history of substance abuse or addiction?",
        a: "We are not a substance detox centre, and are happy to recommend a well-regarded alternative in Bali. If you have been completely clean (aside from tobacco) for 12+ months, please talk to us about joining.",
      },
    ],
  },
  {
    title: "Bookings & pricing",
    items: [
      {
        q: "Where are the prices?",
        a: "Choose your program on the Bookings page and click ‘register here’ to see room options and pricing. All prices are all-inclusive of program and accommodation.",
      },
      { q: "What currency are your prices in?", a: "USD, unless noted otherwise — it keeps things stable for our global clients." },
      {
        q: "Do you offer twin share discounts?",
        a: "Yes — 15% off for couples and twin share (2 people in one bedroom), already reflected in the share options at registration. Twin beds are available in the Muladhara and Manipura rooms; all rooms except Anahata take shared-bed bookings.",
      },
      {
        q: "How do I secure a booking?",
        a: "A 25% non-refundable deposit secures your place; the balance is due no later than 30 days before arrival. Bookings are made online with secure credit card payment.",
      },
      {
        q: "Can I stay extra nights before or after?",
        a: "Yes — we offer 25% off pre and post retreat accommodation. Select it in the registration form or email us later.",
      },
      {
        q: "Why aren’t you on TripAdvisor?",
        a: "We choose not to be, as much online feedback is unreliable. Instead every testimonial comes with the guest’s photo, name and occupation — see our Testimonials page.",
      },
    ],
  },
  {
    title: "Travel & arrival",
    items: [
      {
        q: "What time do I start and finish?",
        a: "Arriving the day before is ideal. On Day One health assessments start from 11am, with group orientation around 3–4pm. On the last day you break your cleanse around 9–10am and check out before midday — flights after about 2:30pm are best.",
      },
      {
        q: "Do I need a visa for Bali?",
        a: "Rules change, so check your own requirements. Many countries (incl. Australia, UK, US, NZ) receive a 30-day visa on arrival; some pay US$35. Make sure your passport has at least 8 months’ validity.",
      },
      {
        q: "What happens when I arrive at the airport?",
        a: "Airport transfers are included. A Balinese driver will be waiting with your name on a sign, and drives you to Ubud — about 1.5 hours. Immigration can take 30 minutes to over an hour; your driver will wait.",
      },
      {
        q: "I can’t find my driver — help!",
        a: "Take your time and look again for your name sign. Then call our Transport Manager, Pak Made, on +62 812 388 464 14, or the retreat centre landline on +62 361 970 778. If all else fails, call or text +62 812 396 171 44.",
      },
      {
        q: "What should I bring?",
        a: "Non-chemical toiletries, swimwear, 2 sarongs, a light jumper, sunscreen and hat, comfortable yoga clothes, shoes for morning rice paddy walks, and sanitary items. We supply natural products in your room, plus a library and paints.",
      },
      {
        q: "Where can I exchange foreign cash?",
        a: "Wait until Ubud — we use a reputable exchange house near the retreat centre with fair rates. We advise against exchanging at Bali airport.",
      },
    ],
  },
];
