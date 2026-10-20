import type { Day } from "@/components/pages/retreats/DaySchedule";

/** Booking + waitlist links used by the original site. */
export const links = {
  baliBook: "https://naturalinstinctwellbeing.wetravel.com/checkout_embed?uuid=71579612",
  baliWaitlist: "https://go.naturalinstincthealing.com/BaliRetreatsWaitlist",
  baliWaitlistKajabi: "https://natural-instinct-healing.mykajabi.com/BaliRetreatsWaitlist",
  baliInfo: "https://go.naturalinstincthealing.com/bali-fasting-detox-retreat",
  ausBook: "https://naturalinstinctwellbeing.wetravel.com/checkout_embed?uuid=05240716",
  ausWaitlist: "https://go.naturalinstincthealing.com/australian-retreat-waitlist",
  eliteApply: "https://form.typeform.com/to/HW5U3j",
  eliteInfo: "http://eliteretreat.co/",
};

/**
 * Single source of truth for scheduled retreat dates.
 * Add new rows here (ISO dates); past rows drop off automatically via `upcoming()`,
 * and pages fall back to waitlist / register-interest copy when nothing is scheduled.
 */
export type RetreatDate = {
  /** ISO date, first day. */
  start: string;
  /** ISO date, last day. */
  end: string;
  /** Long label, e.g. "January 3–10, 2026". */
  label: string;
  /** Short label for buttons and stats, e.g. "Jan 3–10". */
  short: string;
  /** Checkout link for this intake. */
  book?: string;
};

export const retreatDates: Record<"bali" | "australia", RetreatDate[]> = {
  bali: [
    { start: "2026-01-03", end: "2026-01-10", label: "January 3–10, 2026", short: "Jan 3–10", book: links.baliBook },
  ],
  australia: [
    { start: "2025-10-28", end: "2025-11-04", label: "Oct 28 – Nov 4, 2025", short: "Oct 28 – Nov 4", book: links.ausBook },
  ],
};

/** Dates that haven't finished yet, soonest first. */
export function upcoming(list: RetreatDate[], now: Date = new Date()): RetreatDate[] {
  return list
    .filter((d) => new Date(`${d.end}T23:59:59`) > now)
    .sort((a, b) => a.start.localeCompare(b.start));
}

/** The next scheduled intake for a location, or undefined when none is announced. */
export function nextDate(where: keyof typeof retreatDates): RetreatDate | undefined {
  return upcoming(retreatDates[where])[0];
}

/** Year of a retreat date (for "Next retreat · 2027" labels). */
export const yearOf = (d: RetreatDate) => d.start.slice(0, 4);

export const benefits = [
  "Weight loss & body re-composition",
  "Hormonal rebalance",
  "Glowing skin, hair and nail health",
  "Increased enthusiasm & motivation",
  "Stress relief & mental clarity",
  "Increased vitality & energy",
  "Digestive balance & immune resistance",
  "Detoxification & cellular renewal",
  "Increased self awareness",
  "Liver cleansing & hormonal balance",
  "Reduced cravings & elevated mood",
  "Improvement in blood circulation",
];

export const complaints = [
  "Digestive complaints",
  "Stress",
  "Overweight & sluggish metabolism",
  "Skin conditions and allergies",
  "Hormonal imbalances in men and women",
  "Poor immune system",
  "General tiredness & lethargy",
  "Overindulgence & food cravings",
  "Poor circulation",
  "Allergies and food intolerances",
  "Depression and anxiety",
  "Lack of concentration and focus",
  "Past or present injuries & convalescence",
  "Slow healing capacity",
];

const d = (n: number) => `/images/2016/02/Bali-fasting-day-${n}.jpg`;

/** Example 10-night Bali schedule (original: "subject to change"). Days 9 and 10 have no original day photo, so they use related retreat photos. */
export const baliDays: Day[] = [
  { day: "Day 1", title: "Arrive & settle", text: "Gentle yoga, a digestive-system workshop, afternoon guided meditation and an informative documentary.", image: d(1) },
  { day: "Day 2", title: "Slow down", text: "Slowing the body down and getting familiar with the daily detox process.", image: d(2) },
  { day: "Day 3", title: "Rice paddies & spa", text: "A rice paddy walk, then hours of steams, saunas and hot/cold dipping pools — straight into a massage.", image: d(3) },
  { day: "Day 4", title: "Nutrition", text: "Yoga, a nutrition workshop and the first private sessions. Free time in town or poolside; documentary at night.", image: d(4) },
  { day: "Day 5", title: "Sunrise bike tour", text: "Through villages and rice paddies (95% downhill), then meditation and the Conscious Cleansing workshop.", image: d(5) },
  { day: "Day 6", title: "Reflect", text: "Yoga, then an open day for beauty care in town or resting — checking in on what you came to achieve.", image: d(6) },
  { day: "Day 7", title: "Water purification", text: "Water therapy or stretching, a purification ceremony with a Balinese High Priestess, then a massage.", image: d(7) },
  { day: "Day 8", title: "Raw food kitchen", text: "Deeper yoga, a private session and the Raw Food Kitchen Class for post-retreat eating. Movie night.", image: d(8) },
  { day: "Day 9", title: "Spa return", text: "Guests' choice of mat class or nature, back to the spa for steam, sauna and pools, then massages.", image: "/images/2013/12/retreat-1-web.jpg" },
  { day: "Day 10", title: "Liver flush", text: "Final yoga, private sessions or an optional 'high colonic', then the liver flush drink in the evening.", image: "/images/2016/02/bali-superfood-retreat-home.jpg" },
  { day: "Day 11", title: "Break-fast", text: "Breaking-fast around 9am, sharing the experience, finishing at approx. 10–11am. Late check-out if rooms allow.", image: d(11) },
];

export const baliInclusions = [
  "Two airport/hotel transfers (incoming and outgoing)",
  "Pre-cleanse support and information",
  "Welcome pack & educational workbook",
  "Full use of retreat facilities, incl. onsite infrared sauna",
  "Orientation, health assessment and physical examination",
  "Steam & sauna at a local spa (1× 7-night, 2× 10-night)",
  "5 massages (10-night) or 3 massages (7-night)",
  "Guided meditations",
  "Daily guided exercise: yoga, walks, water therapy, bike tour",
  "Colon cleansing enema kit",
  "1 bike tour through the scenic rice paddies",
  "1 cultural/spiritual excursion (typically to a Balinese High Priestess)",
  "Constant on-site support from Western health professionals",
  "All fresh juices, coconuts, broth soup and herbal teas",
  "Practitioner-prescribed herbs, vitamins and probiotics",
  "Workshops: digestion, nutrition, kitchen, conscious cleansing, emotional clearing, work-life balance",
  "Liver flush drink and supporting supplements",
];
