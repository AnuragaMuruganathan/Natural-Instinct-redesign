export type GuestStory = {
  name: string;
  /** Occupation, country (and program/date where the original gives it). */
  meta: string;
  quote: string;
  image?: string;
};

const p = (f: string) => `/images/2013/07/${f}.png`;

/** Featured quotes for the carousel. Trimmed faithfully from the original testimonials page. */
export const featured: GuestStory[] = [
  {
    name: "Jaye Shean",
    meta: "Senior Operator Manufacturing, Australia",
    image: p("Jaye-Shean"),
    quote:
      "This retreat is not like a fad diet or a temporary fix; it has literally transformed my life forever. Kate and Pat, I really feel like you saved my life. Thank you!",
  },
  {
    name: "Lauren Ciarlo",
    meta: "Bali Fasting Detox Retreat · February 2020",
    quote:
      "Thank you NIH for one of the best experiences of my life. Incredibly comprehensive, intentional, supportive, well planned and well paced… I am reborn. So much love.",
  },
  {
    name: "David Meldrum",
    meta: "Mining CEO & Engineer, Australia",
    image: p("David-Meldrum"),
    quote:
      "I was a little skeptical at first… but boy-oh-boy no skepticism now! This has been a total reset for me. Almost certainly the best investment I have ever made in me!",
  },
  {
    name: "Eve Wilson",
    meta: "Bali Total Transformation Retreat · January 2018",
    image: "/images/2018/02/eve-wilson-02.png",
    quote:
      "Exactly what my body and spirit need after the past few years recovering from breast cancer. I feel amazing, have lost weight and feel completely detoxified.",
  },
  {
    name: "Laura Wilson",
    meta: "Bali Fasting Detox Retreat · December 2016",
    quote:
      "I have been doing cleanses every year for 10 years, all over the world. When I discovered Natural Instinct Healing, I finally found the place that not only ticks all the boxes but does so incredibly well.",
  },
  {
    name: "Sally Godfrey",
    meta: "Ceramicist, Australia",
    image: p("Sally-Godfrey"),
    quote:
      "This is the best gift that you could give yourself, and your mind, body, and soul will thank you for it. The setting is a little paradise.",
  },
];

/** The wall of guest stories. Names, photos and words are from the original page. */
export const stories: GuestStory[] = [
  { name: "Katie Burt", meta: "Nurse, Australia · Fasting Detox, Oct 2019", quote: "I have been cracked wide open and healed from inside out. This is one of the most amazing experiences I have ever had in my whole life. I have never felt this good." },
  { name: "Penny Rose", meta: "Director, Australia · Fasting Detox, Mar 2018", image: "/images/2018/06/penny-06.png", quote: "There is not one ounce of doubt in me. I will do this again next year. The detox program gave me much, much more than I could have ever imagined." },
  { name: "Paula Rance", meta: "Farmer, Australia", image: p("Paula-Rance"), quote: "I have not only worked on myself physically, but on the emotional and spiritual. The peace I feel within is amazing." },
  { name: "Tanya Roach", meta: "People & Culture Advisor, Australia · Fasting Detox, Dec 2019", quote: "An amazing opportunity to step back and gain clarity on yourself and your life. You may not think you need it, but if you are already on the website I think you know it’s a sign — do it!" },
  { name: "Damian Parkinson", meta: "Pilot, Australia · Fasting Detox, Mar 2018", image: "/images/2018/04/damien-02.png", quote: "All of the staff, both the hosts and the local staff, without exception made it a very easy course to navigate, welcoming you into the N.I.H family from the very first minute." },
  { name: "Samantha Barridge", meta: "Pilates Instructor & Makeup Artist, Australia", image: p("Samantha-Barridge"), quote: "The healing I have experienced on the T.T retreat in the last 2 weeks is beyond words… It has absolutely changed my life." },
  { name: "Chiara Hicks", meta: "Australia · Fasting Detox, Sep 2019", quote: "I came after the sudden loss of my mom. The team not only helped me get back on my feet but guided and supported me emotionally, physically and mentally." },
  { name: "Lindy Ellis", meta: "Social Worker, Australia", image: p("Lindy-Ellis"), quote: "Way, way beyond my expectation. I have lost 5.3 kilos, but far more importantly I feel spiritually and mentally wonderful and so happy within myself." },
  { name: "Joana Rocha", meta: "Portugal · Fasting Detox, Jan 2018", image: "/images/2018/04/joana-02.png", quote: "An amazing 10 days retreat! The best thing we can do for our true being, and to be more aware of what is blocking our lives." },
  { name: "Nicholle Chandler", meta: "Self Employed, USA", image: p("Nicholle-Chandler"), quote: "My entire life I have had digestive issues… this retreat was the best medicine I have ever gifted myself. My body feels 110% better than when I first arrived." },
  { name: "Brook Valentine", meta: "Teacher Assistant, Australia", image: p("Brook-Valentine"), quote: "The one week I invested with NIH will give me a lifelong change to my attitude towards my health and wellbeing." },
  { name: "Kyrsten Evans", meta: "Governance Advisor, Australia · Fasting Detox, Dec 2016", quote: "I entered fragile, broken and fatigued. I feel light — in my mind, body, and anxieties. I feel rich in my heart and excited to live my life again." },
  { name: "Laura Gonsalves", meta: "Australia · Fasting Detox, Jan 2018", image: "/images/2018/03/laura-02.png", quote: "I came with a basic mindset of losing weight and reconnecting with my higher self, but what I gained was so much more." },
  { name: "Tricia Jensen", meta: "Retired, Bali & Australia", image: p("Tricia-Jensen"), quote: "What an enthusiastic convert I am! Whilst 7kg weight loss is great, I am more excited about the mental and spiritual changes I have experienced in a very safe environment." },
  { name: "Judy Powell", meta: "Manager, Australia", image: p("Judy-Powell"), quote: "Absolutely awesome… it is clear they put their heart and soul into this retreat. The environment is serene and peaceful. I feel absolutely amazing on all levels!" },
  { name: "Jennifer Ciarlo", meta: "Financial Adviser, USA · Total Transformation, Jan 2018", image: "/images/2018/03/jennifer-03.png", quote: "I came here on the brink of breakdown searching for breakthrough… I was welcomed like a friend had arrived, nurtured, and fed well. Through the process, I re-found myself." },
  { name: "Leisha Somers", meta: "Finance/Administration, Australia", image: p("Leisha-Somers"), quote: "The results were amazing: weight loss 4.7kg, glowing skin, no fluid retention or bloating. I will return!" },
  { name: "Natalie Roberts", meta: "Head of HR, UK · Fasting Detox, Apr 2018", quote: "The most incredible experience of my life. I hadn’t realised how lost and unhappy in my skin I was. I am leaving completely renewed." },
  { name: "Justin Petrak", meta: "Operations Manager, Australia", image: p("Justin-Petrak"), quote: "A truly mind, body and soul experience like I never expected. I’m eternally grateful to Kate & the whole team." },
  { name: "Kath Gardiner", meta: "Teacher Aide, Australia", image: p("Kath-Gardiner"), quote: "I came here feeling angry, sad and alone… I feel my heart has grown and I am now happy to be who I am, and know that that is enough." },
  { name: "Stephen Johnson", meta: "United States · Fasting Detox, Mar 2018", quote: "I have been to a number of detox cleansing retreats and Natural Instinct is by far the best one." },
  { name: "Cory Kelly", meta: "Social Media Contractor, USA", image: p("Cory-Kelly"), quote: "Once you gain awareness you don’t lose it — you can only choose to ignore it!" },
  { name: "Jennifer Knight", meta: "Contracts Advisor Manager, Australia", image: p("Jennifer-Knight-2"), quote: "My second time back and as good as the first! The tools I received have resulted in an overall 10kg weight loss." },
  { name: "Madonna Bertini", meta: "Hairdresser, Australia", image: p("Madonna-Bertini"), quote: "Life changing, amazing, and fabulous! All you need is an open mind and the desire to change!" },
  { name: "John Harding", meta: "Australia", image: p("John-Harding"), quote: "The one-on-one counselling was completely unexpected and had the most positive impact on me. I feel free, without guilt or fear." },
  { name: "Gina Suntesic", meta: "Public Servant, Australia · Total Transformation, Jul 2019", quote: "This is my second time. The detox was really the vehicle for the spiritual transformation, and it is handled with respect, love and care." },
  { name: "Jemma Allman", meta: "Receptionist & Barista, Australia", image: p("Jemma-Allman"), quote: "The 10 Day Fasting program in Bali has changed my life and got me excited about my future." },
  { name: "Ashlee Cremasco", meta: "Mine Worker, Australia", image: p("Ashlee-Cremasco"), quote: "So much more than a fasting detox — a lesson in my body on all levels: physical, mental, spiritual and mostly emotional." },
  { name: "Brad Walker", meta: "Mining Team Leader, Australia", image: p("Brad-Walker"), quote: "There is so much more in the program than meets the eye. If you are after a holistic detox and a better life afterwards, this is the journey you need to take." },
  { name: "Mary Traikovski Hampson", meta: "Accountant, Canada", image: p("Mary-Traikovski-Hampson"), quote: "The support was exceptional. The raw food was incredible and inspiring. You truly get transformed — lighter, engaged, healthier and loved!" },
  { name: "Amelia Arneodau", meta: "Ceramist, France · Fasting Detox, Jan 2018", quote: "My stay was perfect. I felt safe as soon as I entered the bubble. All the staff fill us with love and support." },
  { name: "Peter Baker", meta: "Photographer & Videographer, Australia", image: p("Peter-Baker"), quote: "I was able to de-stress in a beautiful environment with fantastic hosts." },
  { name: "Juliana Souza", meta: "Store Manager, New Zealand", image: p("Juliana-Souza"), quote: "Even fasting for 3 days I had energy to climb the volcano. Thank you very much for changing my life!" },
  { name: "Magdalena Von Saleski", meta: "Band Manager, Germany", image: p("Magdalena-Von-Saleski"), quote: "The world needs more people like you who provide a place where someone gets to heal and grow on a spiritual, emotional and physical level." },
  { name: "Sahar El-Adib", meta: "Naturopath, Australia", image: p("Sahar-El-Adib"), quote: "I was reaching burn out… I got more than I bargained for. I am now relaxed, recharged, and ready to face the world again." },
  { name: "Frida Josson", meta: "Student, Sweden", image: p("Frida-Josson"), quote: "Before, I didn’t think you could change that much in just seven days — but now I know!" },
  { name: "Amanda Norman", meta: "Ecological Restorer, Australia", image: p("Amanda-Norman"), quote: "I came with some big requests — spiritually, emotionally and physically — and was given every support. I left renewed and revitalised." },
  { name: "Jan McFarlane", meta: "Australia", image: p("Jan-McFarlane"), quote: "I feel fantastic. I am sleeping well and my inflammation levels are right down. I may have to hire a bus when I come back next year." },
];

/** Video testimonial (first of the original list). */
export const videoTestimonial = "K5MlhvHMNWE";
