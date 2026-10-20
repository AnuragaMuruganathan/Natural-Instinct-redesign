/** Room data for /room-options and /room-options/[slug]. All facts from the original room pages. */
export type Room = {
  slug: string;
  name: string;
  tier: string;
  /** Card image used on the original "Pick your room" grid. */
  card: string;
  hero: string;
  heroPosition?: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  features: { title: string; text?: string }[];
  chakra: { title: string; text: string; image: string };
  gallery: string[];
};

export const rooms: Room[] = [
  {
    slug: "sahasrara-room",
    name: "Sahasrara Room",
    tier: "The Royal Room",
    card: "/images/2013/10/Sahasrara-Royal-Room-web.jpg",
    hero: "/images/2013/10/Sahasrara-2-web.jpg",
    summary: "Our entire private third level, with rice paddy views, for guests who enjoy the finer things in life — and know they deserve it.",
    metaTitle: "Sahasrara Room — Bali Retreat Centre",
    metaDescription:
      "With its king bed, semi-outdoor bathtub and indoor shower with a view of the rice paddy, this room is for guests who enjoy the finer things in life.",
    features: [
      { title: "King bed", text: "Fit for a king or queen." },
      { title: "Entire 3rd level", text: "The whole private top floor, with rice paddy views." },
      { title: "Semi-outdoor bathtub", text: "Plus an indoor shower." },
      { title: "Balinese & Javanese", text: "An amazing fusion of both architectural styles." },
    ],
    chakra: {
      title: "Thousand-fold",
      text: "Sahasrara, the seventh chakra, means ‘thousand fold’ — the infinite chakra that gives us our most direct connection with the Divine, Source and Universal energy.",
      image: "/images/2013/10/Sahasrara-3-web.jpg",
    },
    gallery: [
      "/images/2013/10/Sahasrara-2-web.jpg",
      "/images/2013/10/Sahasrara-6-web.jpg",
      "/images/2013/10/Sahasrara-7-web.jpg",
      "/images/2013/10/Sahasrara-4-web.jpg",
      "/images/2013/10/Sahasrara-8-web.jpg",
      "/images/2013/10/Sahasrara-1-web.jpg",
      "/images/2013/10/Sahasrara-5-web.jpg",
      "/images/2013/10/Sahasrara-3-web.jpg",
    ],
  },
  {
    slug: "manipura-room",
    name: "Manipura Room",
    tier: "The Superior Room",
    card: "/images/2013/10/Manipira-Superior-Room-web.jpg",
    hero: "/images/2013/10/Manipura-3-web.jpg",
    summary: "Second-level views across the retreat centre, a chic king bed and an opulent bathroom — a fitting room for our detox guests.",
    metaTitle: "Manipura Room — Bali Retreat Centre",
    metaDescription:
      "Luxurious and chic king bed, huge desk and an opulent bathroom with private bathtub and shower. A fitting room for guests on our detox programs.",
    features: [
      { title: "King bed", text: "Luxurious and chic." },
      { title: "2nd level views", text: "Looking out across the retreat centre." },
      { title: "Opulent bathroom", text: "Private bathtub plus an additional shower." },
      { title: "Writer’s desk", text: "For igniting all things creative." },
    ],
    chakra: {
      title: "The lustrous gem",
      text: "The fiery third chakra, Manipura, is linked to yellow, self-esteem, warrior energy and transformation — and governs digestion and metabolism. A fitting room for a detox.",
      image: "/images/2013/10/Manipura-8-web.jpg",
    },
    gallery: [
      "/images/2013/10/Manipura-2-web.jpg",
      "/images/2013/10/Manipura-3-web.jpg",
      "/images/2013/10/Manipura-1-web.jpg",
      "/images/2013/10/Manipura-6-web.jpg",
      "/images/2013/10/Manipura-8-web.jpg",
      "/images/2013/10/Manipura-5-web.jpg",
      "/images/2013/10/Manipura-7-web.jpg",
      "/images/2013/10/Manipura-4-web.jpg",
    ],
  },
  {
    slug: "muludhara-room",
    name: "Muladhara Room",
    tier: "The Deluxe Room",
    card: "/images/2013/10/Muladhara-Deluxe-Room-web.jpg",
    hero: "/images/2013/10/Muladhara-4-web.jpg",
    summary: "Complete seclusion and privacy, tucked away by itself on a little stream — the perfect room to ‘go within’.",
    metaTitle: "Muladhara Room — Bali Retreat Centre",
    metaDescription:
      "Our Deluxe Room has a king and day bed, a huge bathroom and limited natural light for guests to ‘go within’ in the peace and solitude of their own space.",
    features: [
      { title: "King bed + day bed", text: "A twin-share option: two separate beds in one room." },
      { title: "Huge bathroom", text: "With loads of cupboard space in the room." },
      { title: "Beside a stream", text: "The flowing water keeps the room comfortably cool." },
      { title: "Complete seclusion", text: "Limited natural light, for peace and solitude." },
    ],
    chakra: {
      title: "The root chakra",
      text: "Centred at the base of the spine, Muladhara tends to our survival needs, a healthy sense of groundedness, basic care of the body and purging the body of wastes.",
      image: "/images/2013/10/Muladhara-3-web.jpg",
    },
    gallery: [
      "/images/2013/10/Muladhara-6-web.jpg",
      "/images/2013/10/Muladhara-5-web.jpg",
      "/images/2013/10/Muladhara-1-web.jpg",
      "/images/2013/10/Muladhara-2-web.jpg",
      "/images/2013/10/Muladhara-4-web.jpg",
      "/images/2013/10/Muladhara-7-web.jpg",
      "/images/2013/10/Muladhara-3-web.jpg",
      "/images/2013/10/Muladhara-8-web.jpg",
    ],
  },
  {
    slug: "ajna-room",
    name: "Ajna Room",
    tier: "The Standard Room",
    card: "/images/2013/10/Ajna-Standard-Room-web.jpg",
    hero: "/images/2013/10/Ajna-4-web.jpg",
    summary: "Anything but ‘standard’ — a beautiful modern room above a bubbling stream. A popular choice, and quick to book out.",
    metaTitle: "Ajna Room — Bali Retreat Centre",
    metaDescription:
      "Ajna is our ‘Standard Room’ offering anything but ‘standard’: 2nd level with a bubbling stream below, queen bed, a ‘writer’s’ alcove and a private bathroom.",
    features: [
      { title: "Queen bed" },
      { title: "2nd level", text: "With a bubbling stream below." },
      { title: "Writer’s alcove", text: "A quiet nook to think and write." },
      { title: "Private bathroom", text: "Clean and modern." },
    ],
    chakra: {
      title: "The third eye",
      text: "Associated with light and indigo blue, Ajna sits just above the eyes. While our two eyes see the material world, Ajna sees beyond — to your higher self and the truth of your soul.",
      image: "/images/2013/10/Ajna-3-web.jpg",
    },
    gallery: [
      "/images/2013/10/Ajna-4-web.jpg",
      "/images/2013/10/Ajna-2-web.jpg",
      "/images/2013/10/Ajna-3-web.jpg",
      "/images/2013/10/Ajna-1-web.jpg",
    ],
  },
  {
    slug: "svadhisthana-rooms",
    name: "Svadhisthana Rooms",
    tier: "The Garden Villa Rooms",
    card: "/images/2013/10/Svadhisthana-Garden-Villa-Rooms.jpg",
    hero: "/images/2017/06/Room-2-living-space.jpg",
    summary: "Two private rooms in our minimalist ‘Japanese Garden Villa’ — complete privacy, right beside the retreat centre.",
    metaTitle: "Svadhisthana Rooms — Bali Retreat Centre",
    metaDescription:
      "The Svadhisthana rooms are two private rooms within our ‘Japanese Garden Villa’ at our growing retreat centre space in Ubud, Bali.",
    features: [
      { title: "Room 1", text: "Two single beds that can be joined to make a king." },
      { title: "Room 2", text: "Queen bed." },
      { title: "Private bathrooms", text: "Each room has its own." },
      { title: "A level each", text: "Each room has its own level and huge living space in the two-storey villa." },
      { title: "Minimalist Japanese", text: "A garden villa adjoining the front wall of the retreat centre." },
      { title: "Great for groups", text: "Ideal for 2 or 3 guests wanting their own private villa." },
    ],
    chakra: {
      title: "Go with the flow",
      text: "Named after the sacral chakra, where emotions reside. Like water, they are fluid — so the bubbling fountain of the Garden Villa is the perfect backdrop to let go and let things flow.",
      image: "/images/2017/06/Villa-Garden.jpg",
    },
    gallery: [
      "/images/2017/06/Room-2-upstairs.jpg",
      "/images/2017/06/Villa-entrance.jpg",
      "/images/2017/06/View-from-room-1-balcony.jpg",
      "/images/2017/06/Room-1-looking-outside.jpg",
      "/images/2017/06/Room-2-looking-out.jpg",
      "/images/2017/06/Room-1-lounge.jpg",
      "/images/2017/06/Common-area.jpg",
      "/images/2017/06/Bath-tubs.jpg",
      "/images/2017/06/Room-2-balcony.jpg",
      "/images/2017/06/Fresh-towels.jpg",
      "/images/2017/06/Light.jpg",
    ],
  },
  {
    slug: "vishuddhi-rooms",
    name: "Vishuddhi Rooms",
    tier: "The Bungalow Rooms",
    card: "/images/2013/10/Vishuddhi-Budget-Rooms-web.jpg",
    hero: "/images/2014/08/Vishuddhi-1-web.jpg",
    summary: "Two identical private rooms in a traditional Javanese teak ‘juglo’ — for guests on a smaller budget who still want their own bathroom.",
    metaTitle: "Vishuddhi Rooms — Bali Retreat Centre",
    metaDescription:
      "The Vishuddhi rooms are two identical private rooms within a traditional Javanese teak ‘juglo’ building, at the front of our organic vegetable garden.",
    features: [
      { title: "Queen beds", text: "In two identical private rooms." },
      { title: "Private bathrooms", text: "Each room has its own." },
      { title: "Shared verandah", text: "A cute little verandah overlooking the pool." },
      { title: "Javanese teak ‘juglo’", text: "At the front of our organic vegetable garden; built August 2014." },
    ],
    chakra: {
      title: "Purification",
      text: "Named after the throat chakra, Vishuddhi means ‘purification’ — of body, psyche and mind — and is responsible for health, youth and longevity.",
      image: "/images/2014/08/Vishuddhi-4-web.jpg",
    },
    gallery: [
      "/images/2014/08/Vishuddhi-2-web.jpg",
      "/images/2014/08/Vishuddhi-1-web.jpg",
      "/images/2014/08/Vishuddhi-3-web.jpg",
      "/images/2014/08/Vishuddhi-4-web.jpg",
    ],
  },
  {
    slug: "anahata-room",
    name: "Anahata Rooms",
    tier: "The Shared Rooms",
    card: "/images/2013/10/Anahata-Share-Rooms-2-web.jpg",
    hero: "/images/2013/10/Anahata-7-web.jpg",
    summary: "The heart of our retreat centre — stained glass windows, the grounding river and two adjoining bedrooms for shared stays.",
    metaTitle: "Anahata Rooms — Bali Retreat Centre",
    metaDescription:
      "The heart of our retreat centre, with elegant stained glass windows. Two adjoining private bedrooms on the ground floor.",
    features: [
      { title: "Up to 3 guests", text: "Two adjoining bedrooms in shared accommodation." },
      { title: "Anahata 1", text: "2 × single beds." },
      { title: "Anahata 2", text: "1 × small double bed." },
      { title: "Shared bathroom", text: "One big, beautiful bathroom, reached through Anahata 2." },
      { title: "Ground floor", text: "Bordering the common area; a common toilet is outside." },
      { title: "Stained glass", text: "The royal elegance of the windows, beside the river." },
    ],
    chakra: {
      title: "Un-struck",
      text: "Named after the heart chakra, Anahata means ‘un-struck’ or ‘unhurt’ — beneath our stories of pain lie wholeness, boundless love and a wellspring of compassion.",
      image: "/images/2013/10/Anahata-2-web.jpg",
    },
    gallery: [
      "/images/2013/10/Anahata-4-web.jpg",
      "/images/2013/10/Anahata-5-web.jpg",
      "/images/2013/10/Anahata-2-web.jpg",
      "/images/2013/10/Anahata-8-web.jpg",
      "/images/2013/10/Anahata-1-web.jpg",
      "/images/2013/10/Anahata-3-web.jpg",
      "/images/2013/10/Anahata-6-web.jpg",
      "/images/2013/10/Anahata-7-web.jpg",
    ],
  },
];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);
