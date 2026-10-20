export type QA = { q: string; a: string };

export type Member = {
  slug: string;
  name: string;
  first: string;
  role: string;
  /** Original circular portrait (transparent PNG). */
  portrait: string;
  /** Square photo for grids. */
  photo: string;
  credentials: string[];
  services: string[];
  intro: string;
  bio: string[];
  qa: QA[];
  metaDescription: string;
};

export const team: Member[] = [
  {
    slug: "kate-reardon",
    name: "Kate Reardon",
    first: "Kate",
    role: "Co-founder · Naturopath",
    portrait: "/images/2013/08/Kate-Reardon.png",
    photo: "/images/2013/07/Kate-Reardon.jpg",
    credentials: [
      "Bachelor of Health Science – Naturopathy",
      "Bachelor of Health Science – Nutritional Medicine",
      "Yoga Teacher",
      "Intuitive Metaphysical Healer",
      "Author and Speaker",
    ],
    services: [
      "Naturopathic & nutritional consultations",
      "Yoga healing sessions",
      "Counseling",
      "Personal mentoring",
      "Intuitive healing & emotional clearing",
      "Flower essence therapy",
    ],
    intro:
      "Co-founder and managing director of Natural Instinct Healing — naturopath, nutritionist, yoga teacher, intuitive healer and author of The Essential Cleanse.",
    bio: [
      "Kate set out to find the most dynamic way to help people achieve radical healing on a mind, body and soul level.",
      "That journey began in her own clinical practice in Australia, and led to managing health retreats in Thailand, one-on-one clients worldwide, workshops, public speaking, health writing and transformational healing circles.",
      "She has guided thousands of people to radiant health through cleansing, and shares the secrets and science in her first book, The Essential Cleanse.",
    ],
    qa: [
      { q: "Who inspires you?", a: "My beautiful family, nature, music, travel, dance." },
      { q: "What motivates you?", a: "Everyday heroes who are brave enough to follow their own dreams & surrender to their heart’s desires." },
      { q: "3 foods you couldn’t live without", a: "Eggs, mangoes, fish." },
      { q: "Personal motto", a: "I choose LOVE." },
      { q: "Co-workers in 3 words", a: "Groundbreaking, dynamic, compassionate." },
      { q: "#1 health tip", a: "Practice self love. Fill your tank first!" },
    ],
    metaDescription:
      "Naturopath, nutritionist, yoga teacher and co-founder of Natural Instinct Healing — Kate Reardon helps people transform their lives through cleansing.",
  },
  {
    slug: "pat-reardon",
    name: "Pat Reardon",
    first: "Pat",
    role: "Business & programs",
    portrait: "/images/2013/08/Pat-Reardon.png",
    photo: "/images/2013/07/Pat-Reardon.jpg",
    credentials: ["Bachelor of International Business"],
    services: ["Corporate health & wellness"],
    intro:
      "The driving force behind NIH’s business — managing the company, coordinating programs and staying hands-on with our clients.",
    bio: [
      "Combining a love of all things Español with a flair for business, Pat completed a degree in International Business after travels through Europe, the Caribbean and Central & South America.",
      "Five years in sales and management gave him first-hand experience of the corporate world so many of our clients come from.",
      "Today he helps clients understand their work-life balance aspirations and empowers them with effective tools to stay on track.",
    ],
    qa: [
      { q: "Who inspires you?", a: "Anyone who has an idea and goes about making it happen — and a good comeback story, like surfer Mark ‘Occy’ Occhilupo." },
      { q: "What motivates you?", a: "Surfing, nature, and accomplishing goals." },
      { q: "3 foods you couldn’t live without", a: "Mangoes, eggs, lamb." },
      { q: "Personal motto", a: "This moment will never happen again, so soak it all up." },
      { q: "Co-workers in 3 words", a: "Mystical, evolving, and receptive." },
      { q: "#1 health tip", a: "Stay active. And try to spend time in the ocean!" },
    ],
    metaDescription:
      "With a professional career in sales and management and a degree in International Business, Pat Reardon manages people and businesses to achieve their goals.",
  },
  {
    slug: "lola-taylor",
    name: "Lola Taylor",
    first: "Lola",
    role: "Naturopath",
    portrait: "/images/2014/08/Lola-Taylor.png",
    photo: "/images/2014/08/Lola-Taylor.png",
    credentials: ["Bachelor of Health Science – Naturopathy"],
    services: ["Naturopathic & nutritional consultations", "Flower essence therapy"],
    intro:
      "A fully qualified naturopath who brings naturopathic healing out of the clinic and into nature.",
    bio: [
      "Raised in Tasmania with the Tarkine rainforest as her backyard, Lola grew up among herbalists, kinesiologists, reflexologists and artists.",
      "She completed her naturopathy studies at the Endeavour College of Natural Health in 2011, then consulted in Queensland and Western Australia.",
      "Wanting a more hands-on approach, she moved into retreat work — and after a year backpacking South East Asia in 2013, found her way to Ubud and the NIH team.",
    ],
    qa: [
      { q: "Who inspires you?", a: "Female entrepreneurs, street performers, environmentalists, elderly couples holding hands!" },
      { q: "What motivates you?", a: "Meditation, exercise, reggae music, waterfalls, art, travel." },
      { q: "3 foods you couldn’t live without", a: "Eggs, avocado, berries." },
      { q: "Personal motto", a: "Your thoughts create your reality." },
      { q: "Co-workers in 3 words", a: "Passionate, honest, supportive." },
      { q: "#1 health tip", a: "Alkalise and hydrate with at least 2 litres of water daily. Breathe deeply. Be kind to yourself." },
    ],
    metaDescription:
      "Lola is a fully qualified Naturopath who completed her studies at the Endeavour College of Natural Health in 2011, with consulting experience in Queensland and Western Australia.",
  },
];

export const getMember = (slug: string) => team.find((m) => m.slug === slug);
