/**
 * Store catalogue, carried over from the WooCommerce shop (prices in AUD cents).
 * Prices are read on the server at checkout, so the cart can never set its own.
 * Slugs match the old /product/<slug>/ URLs so those redirect cleanly.
 */

export type ProductImage = {
  src: string;
  alt: string;
  /** Artwork with text (covers, digital boxes) is shown whole; photos are cropped to fill. */
  fit?: "cover" | "contain";
};

export type Product = {
  slug: string;
  name: string;
  /** AUD cents. */
  price: number;
  kind: "physical" | "digital";
  tagline: string;
  summary: string;
  images: ProductImage[];
  intro: string[];
  list?: { title: string; items: { name: string; text?: string; image?: string }[] };
  outro?: string[];
};

export const CURRENCY = "aud";

/** Countries we post physical products to. Shipping is free. */
export const SHIP_COUNTRIES = ["AU"] as const;

export const products: Product[] = [
  {
    slug: "detoxbox",
    name: "Detox Box",
    price: 29700,
    kind: "physical",
    tagline: "A guided 7-day home detox kit",
    summary:
      "A guided 7 day home detox cleanse kit guaranteed to have you energised, with a clarity of mind, and back in your mojo flow! The Detox Box contains all the support, recipes and supplements you need — simply add your vegetables and fruit.",
    images: [
      { src: "/images/2018/11/Physcial-Detox-Box.jpg", alt: "The Detox Box opened, showing supplements, oil and a body brush" },
      { src: "/images/2018/11/Detox-Box-3.jpg", alt: "The Detox Box contents laid out" },
      { src: "/images/2018/11/Detox-Box-2.jpg", alt: "The Detox Box packed and ready to post" },
      { src: "/images/2018/11/Cleanse-Guide-Book.jpg", alt: "Cleanse guide book" },
      { src: "/images/2018/11/Cleanse-Recipe-Book.jpg", alt: "Cleanse recipe book" },
    ],
    intro: [
      "A tool box to rejuvenate your body, mind & spirit — designed to combat the ill-effects of modern day toxicity, guiding and supporting you from feeling sluggish, unclear and stressed to thriving with new energy, clarity and motivation.",
      "Crafted by Natural Instinct Healing’s qualified team of naturopaths, nutritionists and detox experts, who follow a very holistic approach to health, the Detox Box is designed to get you back on track and performing at your potential.",
    ],
    list: {
      title: "What’s in the box",
      items: [
        { name: "Cleanse Guide Book", text: "A step-by-step ‘home cleanse’ guide.", image: "/images/2018/11/Cleanse-Guide-Book.jpg" },
        { name: "Cleanse Recipe Book", text: "Naturopath & nutritionist approved recipes.", image: "/images/2018/11/Cleanse-Recipe-Book.jpg" },
        { name: "Green Powder", text: "Organic & powerful greens powder. It tastes amazing too!", image: "/images/2018/11/Supergreens-Powder.jpg" },
        { name: "Raw Cacao Powder", text: "Organic raw cacao, the best locally grown in Bali.", image: "/images/2018/11/cacao.png" },
        { name: "Cleanse & Clear Spray", text: "A unique blend to clear negative energy and restore balance.", image: "/images/2018/11/Cleanse-Clear-Spray.jpg" },
        { name: "Turmeric Powder", text: "Natural and preservative-free, from ethical Balinese farmers.", image: "/images/2018/11/Turmeric-Powder.jpg" },
        { name: "Cold Pressed VCO", text: "Virgin coconut oil direct from the land of coconuts, Bali.", image: "/images/2018/11/Virgin-Coconut-Oil.jpg" },
        { name: "Dry Skin Body Brush", text: "Helps release toxins from your largest eliminative organ.", image: "/images/2018/11/Dry-Skin-Body-Brush.jpg" },
        { name: "Organic Beauty & Skincare", text: "So no toxins touch your skin.", image: "/images/2018/11/Orgainc-Beauty-Skin-Care.jpg" },
        { name: "Digital Detox USB Card", text: "Tailored resources to deepen your detox experience.", image: "/images/2018/11/Digital-Detox-Resources.jpg" },
      ],
    },
    outro: ["All you need to add is fresh fruit and vegetables!"],
  },
  {
    slug: "digitaldetoxbox",
    name: "Digital Detox Box",
    price: 4700,
    kind: "digital",
    tagline: "The guided home cleanse, delivered digitally",
    summary:
      "A tool box of digital resources to rejuvenate your body, mind and spirit — for those already equipped with their own superfood supplements who want a professionally guided home cleanse.",
    images: [
      { src: "/images/2018/11/Digital-Detox-Box.jpg", alt: "Digital Detox Box cleanse guide cover", fit: "contain" },
      { src: "/images/2018/11/Cleanse-Recipe-Cover.png", alt: "Cleanse recipe book cover", fit: "contain" },
    ],
    intro: [
      "Designed to combat the ill-effects of modern day toxicity: guiding and supporting you from feeling sluggish, unclear and stressed to thriving with new energy, clarity and motivation.",
      "Designed by Natural Instinct Healing’s qualified team of naturopaths, nutritionists and detox experts, the Digital Detox Box is designed to get you back on track and performing at your potential.",
    ],
    list: {
      title: "What’s included",
      items: [
        { name: "Cleanse guidebook" },
        { name: "Cleanse recipe book" },
        { name: "Meditation files" },
        { name: "Support videos" },
        { name: "Tips and support from our team of professionals" },
      ],
    },
    outro: ["Instant access, so you can start your cleanse today. The Digital Detox Box excludes any physical products."],
  },
  {
    slug: "theessentialcleanse",
    name: "The Essential Cleanse",
    price: 2995,
    kind: "physical",
    tagline: "Kate Reardon’s 21-day guided journey, in print",
    summary:
      "Weaving personal stories with expert guidance, you are invited to walk the journey that will purify and restore your body, mind and spirit. More than a day-by-day health program, it’s a love letter of essential wisdom.",
    images: [
      { src: "/images/2021/07/The-Essential-Cleanse-Cover-MEDIUM-WEB.jpg", alt: "The Essential Cleanse book cover", fit: "contain" },
    ],
    intro: [
      "In The Essential Cleanse you will learn that cleansing is a process of releasing and letting go of all that no longer serves us — releasing the blockages that create a barrier between where we are and where we want to be.",
    ],
    list: {
      title: "Following the 21-day guided journey, you will",
      items: [
        { name: "Completely clean and restore your digestive system" },
        { name: "Heal and activate all your major organs" },
        { name: "Learn what foods serve to repair and regenerate your body" },
        { name: "Create and restore rituals and peaceful practices" },
        { name: "Release negative self-talk" },
        { name: "Learn how to tune into your body’s healing wisdom" },
        { name: "Cultivate self-love and self-worth" },
        { name: "Restore your body’s natural healing ability" },
        { name: "Learn essential tools to deal with overwhelm and stress" },
        { name: "Connect into the deepest part of who you are" },
        { name: "Discover your true purpose and cultivate inner harmony" },
      ],
    },
    outro: [
      "Many of us never experience how radiant and truly alive we are meant to feel. Instead we stay trapped in a cycle of poor health, self-sabotaging patterns and limiting beliefs, and keep feeding our minds, bodies and spirits with things that don’t serve us.",
      "You may be treating your symptoms, but the causes of dis-ease lie much deeper. If you’ve tried everything and still haven’t found the vibrancy, aliveness, joy and health you desire, chances are you’re dealing with toxic overload — and you, my friend, are in need of a cleanse.",
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);
