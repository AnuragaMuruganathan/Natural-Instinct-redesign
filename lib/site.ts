export const LIVE = "https://naturalinstincthealing.com";

export const site = {
  name: "Natural Instinct Healing",
  tagline: "Fasting, detox & healing retreats in Bali, Australia and Spain",
  email: "info@naturalinstincthealing.com",
  phone: "+61 450 030 681",
  whatsapp: "+62 822 3535 8650",
  whatsappHref: "https://wa.me/message/SCVXCLVNDEQNH1",
  socials: [
    { label: "Instagram", href: "https://instagram.com/naturalinstincthealing/" },
    { label: "Facebook", href: "https://www.facebook.com/naturalinstincthealing" },
    { label: "YouTube", href: "https://www.youtube.com/user/NIHealing" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/natural-instinct-healing" },
    { label: "Twitter", href: "https://twitter.com/NIHealing" },
  ],
  external: {
    store: `${LIVE}/shop/`,
    virtual: "https://go.naturalinstincthealing.com/VirtualDetoxRetreat",
    cart: `${LIVE}/cart/`,
  },
} as const;

export type NavLink = { label: string; href: string; note?: string; external?: boolean };
export type NavGroup = { label: string; href: string; image?: string; links: NavLink[] };

export const nav: NavGroup[] = [
  {
    label: "Retreats",
    href: "/retreats",
    image: "/images/2023/11/Tjumpuan-ridge-Ubud.jpg",
    links: [
      { label: "Bali Fasting Detox Retreat", href: "/bali-detox-retreat", note: "Our award-winning signature" },
      { label: "Australia Fasting Detox Retreat", href: "/australia-fasting-detox-retreat", note: "Secluded Byron Bay" },
      { label: "Spain Fasting Detox Retreat", href: "/spainretreat", note: "Mallorca, Mediterranean calm" },
      { label: "Virtual Detox Retreats", href: site.external.virtual, note: "Retreat at home", external: true },
      { label: "Bali Retreat Centre", href: "/bali-retreat-centre", note: "Our sanctuary in Ubud" },
      { label: "Room Options", href: "/room-options", note: "Seven chakra-named spaces" },
    ],
  },
  {
    label: "About",
    href: "/about-us",
    image: "/images/2021/09/pat-and-kate.jpeg",
    links: [
      { label: "Our Story", href: "/about-us" },
      { label: "Meet the Team", href: "/about-us#meet-the-team" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Press & Awards", href: "/press" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Learn",
    href: "/resources",
    image: "/images/2020/03/Hub-image.jpg",
    links: [
      { label: "Online Resources", href: "/resources" },
      { label: "Lean In Podcast", href: "/lean-in" },
      { label: "Articles", href: "/blog" },
      { label: "Free 5 Day Detox Challenge", href: "/5-day-detox-challenge" },
      { label: "Superfood Cleanse", href: "/superfood-cleanse" },
      { label: "Services & Consultations", href: "/services" },
    ],
  },
  { label: "Store", href: site.external.store, links: [] },
  { label: "Contact", href: "/contact-us-enquiries", links: [] },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Retreats",
    links: [
      { label: "Bali Fasting Detox", href: "/bali-detox-retreat" },
      { label: "Australia Fasting Detox", href: "/australia-fasting-detox-retreat" },
      { label: "Spain Fasting Detox", href: "/spainretreat" },
      { label: "Retreat Centre", href: "/bali-retreat-centre" },
      { label: "Room Options", href: "/room-options" },
      { label: "Bookings", href: "/bookings" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about-us" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Press", href: "/press" },
      { label: "FAQ", href: "/faq" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Online Resources", href: "/resources" },
      { label: "Lean In Podcast", href: "/lean-in" },
      { label: "Articles", href: "/blog" },
      { label: "Services", href: "/services" },
      { label: "Store", href: site.external.store, external: true },
    ],
  },
];
