export type Service = {
  slug: string;
  title: string;
  /** Short title for the hero (rendered display size). */
  heroTitle: string;
  /** Card / meta description. */
  summary: string;
  /** Card image (the original 900×250 strips). */
  image: string;
  /** Optional larger hero photo; falls back to `image`. */
  hero?: string;
  position?: string;
  /** Hero lede, ≤ ~25 words. */
  lede: string;
  /** "What it is" heading + condensed text (≤ ~40 words). */
  whatTitle: string;
  what: string;
  /** Optional second condensed paragraph shown as bullets/steps. */
  howTitle?: string;
  how?: string[];
  /** How sessions are delivered (from source). */
  availability: string;
  benefits: string[];
  testimonials?: { quote: string; name: string; meta?: string }[];
};

export const services: Service[] = [
  {
    slug: "naturopathic-nutritional-consultations",
    title: "Naturopathic & Nutritional Consultations",
    heroTitle: "Naturopathic & Nutritional Consultations",
    summary: "Treat the cause, not the symptom: a plan built around your goals, budget and lifestyle.",
    image: "/images/2016/02/naturopathic-3.jpg",
    hero: "/images/2016/02/bali-superfood-retreat-home.jpg",
    lede: "Naturopathy centres on creating wellness — treating the cause of the problem and bringing you back into balance and harmony.",
    whatTitle: "Wellness, from the root",
    what: "Whether you feel tired, run down, stressed or want to reduce weight or cholesterol, naturopathy can make a difference — for children and adults of all ages.",
    howTitle: "How a consultation works",
    how: [
      "Your symptoms, concerns and a detailed case history: medical, family, eating and lifestyle habits",
      "Non-invasive assessment: iridology, nail and tongue analysis, blood pressure and physical assessment",
      "Causative and contributing factors identified, physical, mental and emotional",
      "A treatment plan built together to suit your goals, budget and lifestyle",
    ],
    availability: "Available via Zoom or video call, phone or email consults",
    benefits: [
      "Treat the causes of stress & anxiety, depression & insomnia",
      "Treat the causes of digestive complaints, skin conditions and chronic illness",
      "Weight loss management and food allergies & intolerances",
      "Children’s health and wellbeing",
      "Male and female reproductive issues and complaints",
      "Plus many more benefits",
    ],
    testimonials: [
      {
        quote:
          "Kate has been a sincere confidante for me as I have worked through health and emotional challenges… I leave them feeling renewed, supported and light.",
        name: "Alicia",
        meta: "Teacher, Australia",
      },
      {
        quote:
          "Kate has provided me with a holistic approach to my health and well being, something that I could not find from a normal doctor. Her breadth of knowledge, care and intuition were evident from my first consultation.",
        name: "Ben",
        meta: "Financial Advisor, Australia",
      },
    ],
  },
  {
    slug: "flower-essence-therapy",
    title: "Flower Essence Therapy",
    heroTitle: "Flower essence therapy",
    summary: "Essences from flowering plants to restore emotional and physical balance.",
    image: "/images/2016/02/flower-essence.jpg",
    lede: "Essences from flowering plants that restore emotional and physical balance — and support you through transition and change.",
    whatTitle: "Balance through nature",
    what: "Flower essence therapy grew from the belief that illness and dysfunction stem from a person’s state of mind and temperament. It works exceptionally well for people who are emotionally exhausted, stressed and out of balance.",
    availability: "Available via Zoom or video call, phone or email consults",
    benefits: [
      "Assists emotional imbalances",
      "Helps achieve strength, clarity, direction, inner peace, wisdom, creativity and fun",
      "Supports spiritual growth",
      "Specific essences selected and administered according to your individual needs",
    ],
  },
  {
    slug: "intuitive-healing-emotional-clearing",
    title: "Intuitive Healing & Emotional Clearing",
    heroTitle: "Intuitive healing",
    summary: "Release the blockages standing between you and total wellbeing and happiness.",
    image: "/images/2016/02/intuitive-healing.jpg",
    lede: "Let go of the thought patterns and cellular memories blocking you from a happy, healthy and fulfilling life.",
    whatTitle: "Clear what holds you back",
    what: "So many physical symptoms start in our emotions and thought patterns. Emotional clearing releases those blockages metaphysically — through energy transformation affecting the physical, emotional and spiritual body.",
    howTitle: "In a session",
    how: [
      "A relaxed, safe and meditative environment",
      "Looking deep inside and connecting to the true essence of who you are",
      "Blockages released metaphysically, with your permission",
    ],
    availability: "Available via Zoom or video call, phone or email consults",
    benefits: [
      "Emotional & spiritual release of blockages",
      "Past life regression to release blockages",
      "Metaphysical healing methods",
      "Visualization & meditation techniques",
      "Restorative and transformative results",
    ],
  },
  {
    slug: "nutritional-counselling",
    title: "Nutritional Counselling",
    heroTitle: "Nutritional counselling",
    summary: "Personalised diet and lifestyle programs that cut through conflicting nutrition advice.",
    image: "/images/2016/02/nutritional-2.jpg",
    lede: "Personalised diet and lifestyle programs that build health within your goals, beliefs, lifestyle and budget.",
    whatTitle: "Through the nutrition maze",
    what: "Registered Holistic Nutritional Consultants are trained in natural nutrition and complementary therapies. We help identify and correct the nutritional causes of disease — and guide you through the maze of books, supplements and diets.",
    availability: "Available via in-person, Zoom or video call, phone or email",
    benefits: [
      "Normalize weight issues",
      "Treat menopause and hormonal imbalances",
      "Family nutrition: children and seniors",
      "Convalescence",
      "Understand the use and abuse of food supplements",
      "Make sense of conflicting theories of nutrition",
      "Understand the consequences of specific food choices",
      "Make choices more appropriate to your needs",
      "Sports nutrition",
      "Balance the nutritional needs of the body",
    ],
  },
  {
    slug: "reiki-consultations-attunements",
    title: "Reiki Consultations & Attunements",
    heroTitle: "Reiki & attunements",
    summary: "Spiritually guided life force energy to balance body, emotions, mind and spirit.",
    image: "/images/2016/02/reiki.jpg",
    position: "60% center",
    lede: "Reiki — ‘spiritually guided life force energy’ — balances your energy fields and chakras so the body’s healing system can work optimally.",
    whatTitle: "A glowing radiance",
    what: "Reiki treats the whole person — body, emotions, mind and spirit — bringing relaxation and feelings of peace, security and wellbeing. A treatment feels like a glowing radiance flowing through and around you.",
    howTitle: "Take Reiki home",
    how: [
      "Once attuned to Reiki energy, you are always attuned",
      "Enhances all forms of body, mind, heart and spiritual practice",
      "Attunements in Reiki Level 1, 2 or 3 are in-person only",
    ],
    availability: "Available via in-person, Zoom or video call, phone or e-mail",
    benefits: [
      "Raises the vibrational frequency of the body",
      "Supports the immune system",
      "Assists the body in cleansing itself of toxins",
      "Accelerates the body’s self-healing abilities",
      "Release stress and tension",
      "Dissolve addictive patterns",
      "Enhance your personal and spiritual growth",
      "Increase your intuitive and psychic awareness",
      "Awaken your innate power to heal yourself",
      "Experience a deep connection with Source",
    ],
  },
  {
    slug: "corporate-health-wellness-programs",
    title: "Corporate Health & Wellness",
    heroTitle: "Corporate wellness",
    summary: "Customised holistic seminars and programs that educate and empower your team.",
    image: "/images/2016/02/corporate-1.jpg",
    lede: "Customised holistic seminars and ongoing programs that educate, motivate and empower your employees — and energise your workplace.",
    whatTitle: "Results-driven wellbeing",
    what: "Our methodology is results driven, with continuous improvement and support. Proven tools and up-to-date knowledge bring together people from every department and level — with fun and team spirit built in.",
    howTitle: "Program inclusions",
    how: [
      "Stress response & management techniques",
      "Work-life balance",
      "Ongoing support for staff, including online and a take-home manual",
    ],
    availability: "Health & wellness seminars and tailored ongoing corporate programs",
    benefits: [
      "Motivated staff and increased job satisfaction",
      "Higher standards of performance",
      "Increased morale and cohesive team work",
      "Access to ongoing expert advice in health and nutrition",
      "Enhanced retention and recruitment of quality staff",
      "Reduced sickness and absenteeism",
      "Overall improvement in employee health status",
      "Identification and management of current health issues",
      "Good health in the workplace, home life and community",
    ],
  },
  {
    slug: "holoenergetics-consultations",
    title: "Holoenergetics® Consultations",
    heroTitle: "Holoenergetics®",
    summary: "Love and forgiveness as tools for transformation, beyond the relief of symptoms.",
    image: "/images/2016/02/holoenergetics-1.jpg",
    lede: "A healing methodology using love and forgiveness as tools for transformation — going beyond symptoms to their fundamental source.",
    whatTitle: "The heart of healing",
    what: "Trauma and stress can become locked in the body. Through coherent heart focus we recognise, resonate, release and replace energy no longer aligned with your goals. You set the intention; we guide the journey.",
    availability: "Available in person or via Zoom or video call",
    benefits: [
      "Improve and heal physical limitations, e.g. poor eyesight, stiff muscles",
      "Resolve emotional issues",
      "Enhance creativity",
      "Expand your awareness",
      "Release and forgive yourself and others",
      "Deepen your personal development",
      "Energetically replace dysfunctional patterns",
      "Clear past conditioning and treasured wounds",
      "Bring more clarity to decision making",
      "Connect to your own inner wisdom and healing Self",
    ],
  },
  {
    slug: "matrix-energetics-consultations",
    title: "Matrix Energetics Consultations",
    heroTitle: "Matrix Energetics",
    summary: "Subtle energy physics, consciousness and focused intent for quick, observable change.",
    image: "/images/2016/02/matrix-3.jpg",
    lede: "Based on subtle energy physics, consciousness and focused intent to create quick, observable changes.",
    whatTitle: "Easier felt than explained",
    what: "A session starts with a light, gentle touch — sitting, standing or lying down — and builds to a new joy-filled state of being that can support life changes.",
    availability: "Available in-person",
    benefits: [
      "Create new possibilities",
      "Access new states of awareness",
      "Re-establish communication at the cellular level",
      "Clear out the causes of pain",
      "Release mental and emotional blocks",
      "Re-align the physical body",
      "Increase circulation",
      "Raise energy levels",
      "Create ease and comfort",
      "Restore physical, mental and emotional balance",
    ],
  },
  {
    slug: "psych-k-consultations",
    title: "PSYCH-K® Consultations",
    heroTitle: "PSYCH-K®",
    summary: "Change self-limiting subconscious beliefs into self-enhancing ones.",
    image: "/images/2016/02/psych-3.jpg",
    lede: "A spiritual process with lasting psychological and physical benefits — changing self-limiting beliefs into self-enhancing ones.",
    whatTitle: "Mind, soul and spirit",
    what: "Feel trapped by limitations? You may have a conflict between conscious desires and subconscious beliefs. PSYCH-K® uses kinesiology (muscle testing) to communicate with both minds — and change old beliefs within minutes.",
    availability: "Available via in-person, Zoom or video call, phone or email consults",
    benefits: [
      "Release phobias and fears of death, heights, snakes etc.",
      "Create beliefs that support healthy, loving relationships",
      "Reprogram the negative impact of birth and other traumas",
      "Increase vitality, prosperity, self-esteem and creativity",
      "Communicate with your Higher Self",
      "Resolve painful memories and find greater peace",
      "Prepare mind, body, heart and spirit for accelerated change",
      "Transform personal issues with others",
      "Release addictions and cravings",
      "Reprogram empowering beliefs at the subconscious level",
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
