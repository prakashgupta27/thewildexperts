// All safari content lives here. Each entry becomes a card on the home page,
// a pin on the Rajasthan map and its own SEO-friendly page at /safaris/<slug>.
// Images (in /public/images/our-safari-location): `image` is the portrait
// photo (cards, gallery, mobile/tablet backgrounds); `imageWide` is the
// landscape photo used for the Locations background on desktop. Add more photos to `gallery`
// later for a richer gallery.

export type Safari = {
  slug: string;
  name: string;
  short: string;
  animal: string;
  tag: string;
  location: string;
  city: string;
  mapQuery: string;
  lon: number;
  lat: number;
  duration: string;
  bestTime: string;
  rating: number;
  intro: string;
  sections: { title: string; body: string }[];
  highlights: string[];
  timings: { label: string; value: string }[];
  pricing?: {
    rows: { type: string; subtitle: string; indian: string; nonIndian: string }[];
    notes: string[];
  };
  includes: string[];
  image: string;
  /** landscape version, used for wide (desktop) backgrounds */
  imageWide: string;
  gallery: { src: string; alt: string }[];
  faq: { q: string; a: string }[];
};

const defaultTimings = [
  { label: "Morning shift (Oct – Mar)", value: "6:30 AM – 9:30 AM" },
  { label: "Evening shift (Oct – Mar)", value: "2:30 PM – 5:30 PM" },
  { label: "Morning shift (Apr – Jun)", value: "6:00 AM – 9:00 AM" },
  { label: "Evening shift (Apr – Jun)", value: "3:30 PM – 6:30 PM" },
];

const leopardSafariPricing: Safari["pricing"] = {
  rows: [
    { type: "Sharing Gypsy", subtitle: "Per Person", indian: "₹1,500", nonIndian: "₹2,500" },
    { type: "Private Gypsy", subtitle: "Full Gypsy", indian: "₹8,000", nonIndian: "₹15,000" },
  ],
  notes: [
    "One Gypsy can accommodate a maximum of 6 guests.",
    "Private Gypsy booking is available for up to 6 guests.",
    "Sharing safari is charged per person.",
    "Prices are applicable for both Jhalana and Amagarh Leopard Safari.",
  ],
};

const tigerReserveNotes = [
  "Gypsy: Maximum 6 guests per vehicle.",
  "Canter: Maximum 20 guests per vehicle.",
];

export const safaris: Safari[] = [
  {
    slug: "jhalana-leopard-safari",
    name: "Jhalana Leopard Safari",
    short: "Jhalana",
    animal: "Leopard",
    tag: "Most booked",
    location: "Malviya Nagar Industrial Area, Calgiri Marg, Jaipur, Rajasthan – 302017",
    city: "Jaipur",
    mapQuery: "Jhalana Leopard Safari, Calgiri Marg, Malviya Nagar, Jaipur, Rajasthan 302017",
    lon: 75.82,
    lat: 26.86,
    duration: "2.5 – 3 hours",
    bestTime: "October to June",
    rating: 4.9,
    intro:
      "India's first urban leopard reserve sits right inside Jaipur. Jhalana's dry deciduous hills are home to one of the densest leopard populations in the country, so a sighting is often just one bend in the trail away.",
    sections: [
      {
        title: "A leopard reserve inside the Pink City",
        body: "Spread over roughly 20 sq km of Aravalli scrub and rocky ridges, Jhalana is minutes from the city centre. Our naturalists know the resident leopards by name and track fresh pugmarks every morning, giving you the best possible chance of a sighting.",
      },
      {
        title: "More than leopards",
        body: "Look out for striped hyenas, desert foxes, jungle cats, nilgai, spotted deer and over 100 bird species including the Indian pitta and crested serpent eagle. Every drive is different.",
      },
      {
        title: "How your safari works",
        body: "We handle permits, pick you up from your hotel in a luxury vehicle and hand you over to an open safari gypsy with an expert guide. After the drive we drop you back, with tea and snacks on the way.",
      },
    ],
    highlights: ["Highest leopard density in Rajasthan", "15 minutes from Jaipur city", "Open gypsy with expert naturalist", "Great for first-time safaris"],
    timings: defaultTimings,
    pricing: leopardSafariPricing,
    includes: ["Safari permit & booking", "Hotel pick-up & drop", "Open safari gypsy", "Expert naturalist guide", "Water & snacks"],
    image: "/images/our-safari-location/jhalana-animal.webp",
    imageWide: "/images/our-safari-location/jhalana-animal-landscape.webp",
    gallery: [
      { src: "/images/jhalana safari/Indian Leopard.webp", alt: "Jhalana Leopard Safari – Indian leopard" },
      { src: "/images/jhalana safari/Open Jeep Safari.webp", alt: "Jhalana Leopard Safari – open jeep safari" },
      { src: "/images/jhalana safari/aravali hills.webp", alt: "Jhalana Leopard Safari – Aravalli hills" },
      { src: "/images/jhalana safari/Striped Hyena.webp", alt: "Jhalana Leopard Safari – striped hyena" },
      { src: "/images/jhalana safari/Indian Peafowl (Peacock).webp", alt: "Jhalana Leopard Safari – Indian peafowl" },
    ],
    faq: [
      { q: "What are the chances of seeing a leopard?", a: "Jhalana has one of the highest sighting rates in India. While nature is never guaranteed, most of our guests see a leopard within one or two drives." },
      { q: "What is the Jhalana Leopard Safari price for Gypsy booking?", a: "Sharing Gypsy is ₹1,500 per person for Indian guests (₹2,500 for Non-Indian guests). A Private Full Gypsy (up to 6 guests) is ₹8,000 for Indian guests and ₹15,000 for Non-Indian guests." },
      { q: "What ID proof is required for Jhalana safari permits?", a: "Indian guests need a valid government photo ID (Aadhaar, Passport, Voter ID or Driving Licence). Non-Indian guests must carry their original passport details for permit booking." },
      { q: "Is Jhalana safe for children?", a: "Yes. Drives follow forest department rules in sturdy gypsies with trained drivers and guides. Children of all ages are welcome." },
    ],
  },
  {
    slug: "amagarh-leopard-safari",
    name: "Amagarh Leopard Safari",
    short: "Amagarh",
    animal: "Leopard",
    tag: "Hidden gem",
    location: "Near Galtaji Temple, Jaipur, Rajasthan – 302027",
    city: "Jaipur",
    mapQuery: "Amagarh Leopard Safari, Galtaji, Jaipur, Rajasthan 302027",
    lon: 75.87,
    lat: 26.93,
    duration: "2.5 – 3 hours",
    bestTime: "October to June",
    rating: 4.8,
    intro:
      "Amagarh is Jaipur's quieter leopard forest, tucked in the hills behind the famous Galtaji monkey temple. Fewer vehicles mean a calmer, more personal experience with spectacular views of the old city.",
    sections: [
      {
        title: "Wild hills behind Galtaji",
        body: "Rugged Aravalli ridges, old forts and seasonal waterholes create perfect leopard territory. The trails climb to viewpoints over Jaipur, especially stunning at sunrise and sunset.",
      },
      {
        title: "Wildlife you may meet",
        body: "Leopards, striped hyenas, jackals, blue bulls, porcupines and peacocks share these hills. Birdwatchers love Amagarh for raptors and the rare painted sandgrouse.",
      },
      {
        title: "Perfect for repeat visitors",
        body: "Already done Jhalana? Amagarh offers a different landscape and fewer crowds. Many guests combine both for the best leopard-spotting odds in Jaipur.",
      },
    ],
    highlights: ["Less crowded, more personal", "Sunset views over Jaipur", "Ancient temple & fort backdrop", "Combine with Jhalana for better odds"],
    timings: defaultTimings,
    pricing: leopardSafariPricing,
    includes: ["Safari permit & booking", "Hotel pick-up & drop", "Open safari gypsy", "Expert naturalist guide", "Water & snacks"],
    image: "/images/our-safari-location/amagarh-animal.webp",
    imageWide: "/images/our-safari-location/amagarh-animal-landscape.webp",
    gallery: [
      { src: "/images/amagrah/Indian Leopard.webp", alt: "Amagarh Leopard Safari – Indian leopard" },
      { src: "/images/amagrah/  Open Gypsy Jeep Safari .webp", alt: "Amagarh Leopard Safari – open gypsy jeep safari" },
      { src: "/images/amagrah/Historic Amagarh Fort .webp", alt: "Amagarh Leopard Safari – historic Amagarh Fort" },
      { src: "/images/amagrah/Striped Hyena.webp", alt: "Amagarh Leopard Safari – striped hyena" },
      { src: "/images/amagrah/ Indian Peacock & Birdlife.webp", alt: "Amagarh Leopard Safari – Indian peacock and birdlife" },
    ],
    faq: [
      { q: "How is Amagarh different from Jhalana?", a: "Amagarh is hillier and quieter with fewer vehicles. Jhalana has slightly higher sighting rates. Both are excellent." },
      { q: "What is the Amagarh Leopard Safari ticket price?", a: "Sharing Gypsy is ₹1,500 per person for Indian guests (₹2,500 for Non-Indian guests), and a Private Full Gypsy (up to 6 guests) is ₹8,000 for Indian guests (₹15,000 for Non-Indian guests)." },
      { q: "How many guests can sit in one Amagarh safari Gypsy?", a: "One open Gypsy accommodates a maximum of 6 guests, available on both sharing and private full-vehicle booking." },
      { q: "Can I visit Galtaji temple too?", a: "Yes. We can add a short temple stop before or after your safari on request." },
    ],
  },
  {
    slug: "ranthambore-tiger-safari",
    name: "Ranthambore Tiger Safari",
    short: "Ranthambore",
    animal: "Tiger",
    tag: "Iconic",
    location: "Ranthambore National Park, Sawai Madhopur, Rajasthan",
    city: "Sawai Madhopur",
    mapQuery: "Ranthambore National Park, Sawai Madhopur, Rajasthan",
    lon: 76.45,
    lat: 26.02,
    duration: "3 – 3.5 hours",
    bestTime: "October to June (core zones closed Jul – Sep)",
    rating: 4.9,
    intro:
      "Ranthambore is one of the best places on earth to see a wild Bengal tiger. Tigers stroll past a 1,000-year-old fort, lakes and ruined pavilions, making every sighting look like a painting.",
    sections: [
      {
        title: "Where tigers rule the ruins",
        body: "The park covers nearly 1,300 sq km of dry forest, grassland and lakes around the UNESCO-listed Ranthambore Fort. Famous tigresses and their cubs are often seen near Padam Talao and Rajbagh lakes.",
      },
      {
        title: "Gypsy or canter?",
        body: "Choose a 6-seater gypsy for a private, flexible drive or a 20-seater canter for a budget-friendly group safari. We book the best available zones well in advance.",
      },
      {
        title: "Make it a full trip",
        body: "We arrange luxury stays near the park, multiple safaris, fort visits and comfortable transfers from Jaipur (about 3 hours by road) with a professional chauffeur.",
      },
    ],
    highlights: ["World-famous Bengal tigers", "1,000-year-old fort inside the park", "Gypsy & canter options", "Stay + safari packages"],
    timings: [
      { label: "Morning shift (Oct – Feb)", value: "7:00 AM – 10:30 AM" },
      { label: "Evening shift (Oct – Feb)", value: "2:00 PM – 5:30 PM" },
      { label: "Morning shift (Mar – Jun)", value: "6:00 AM – 9:30 AM" },
      { label: "Evening shift (Mar – Jun)", value: "3:00 PM – 6:30 PM" },
    ],
    pricing: {
      rows: [
        { type: "Gypsy Safari (Sharing)", subtitle: "Per Person", indian: "₹3,000", nonIndian: "₹6,500" },
        { type: "Full Private Gypsy", subtitle: "6 Guests", indian: "₹18,000", nonIndian: "₹39,000" },
        { type: "Canter Safari (Sharing)", subtitle: "Per Person", indian: "₹1,800", nonIndian: "₹4,500" },
      ],
      notes: tigerReserveNotes,
    },
    includes: ["Zone booking & permits", "Jaipur ⇄ Ranthambore transfers", "Gypsy or canter safari", "Hotel stay options", "Meals on request"],
    image: "/images/our-safari-location/ranthambore-animal.webp",
    imageWide: "/images/our-safari-location/ranthambore-animal-landscape.webp",
    gallery: [
      { src: "/images/ranthambore/Royal Bengal Tiger.webp", alt: "Ranthambore Tiger Safari – Royal Bengal tiger" },
      { src: "/images/ranthambore/Open Jeep Safari.webp", alt: "Ranthambore Tiger Safari – open jeep safari" },
      { src: "/images/ranthambore/Historic Ranthambore Fort.webp", alt: "Ranthambore Tiger Safari – historic Ranthambore Fort" },
      { src: "/images/ranthambore/Padam Talao Lake.webp", alt: "Ranthambore Tiger Safari – Padam Talao Lake" },
      { src: "/images/ranthambore/Other Wildlife – Deer & Leopards.webp", alt: "Ranthambore Tiger Safari – deer and leopards" },
    ],
    faq: [
      { q: "How far is Ranthambore from Jaipur?", a: "About 160 km, roughly 3 hours by road. We provide luxury vehicles with chauffeurs for the transfer." },
      { q: "What is the Ranthambore Gypsy and Canter safari price?", a: "Sharing Gypsy (6-seater) is ₹3,000 per person for Indian guests (₹6,500 Non-Indian) or ₹18,000 / ₹39,000 for a full private Gypsy. Sharing Canter (20-seater) is ₹1,800 for Indian guests and ₹4,500 for Non-Indian guests." },
      { q: "Which zone is best?", a: "Zones 1–6 are core areas with frequent tiger sightings. We book the best available zone for your dates." },
      { q: "When is Ranthambore National Park open?", a: "Core zones 1–5 are open from October 1 to June 30 and remain closed during the monsoon (July to September)." },
    ],
  },
  {
    slug: "sariska-tiger-safari",
    name: "Sariska Tiger Safari",
    short: "Sariska",
    animal: "Tiger",
    tag: "Nature escape",
    location: "Sariska Tiger Reserve, Alwar, Rajasthan",
    city: "Alwar",
    mapQuery: "Sariska Tiger Reserve, Alwar, Rajasthan",
    lon: 76.42,
    lat: 27.32,
    duration: "3 – 3.5 hours",
    bestTime: "October to June",
    rating: 4.7,
    intro:
      "Sariska is a green valley in the Aravallis and a true conservation success story: tigers were reintroduced here and now thrive again. Expect quiet trails, old temples and plenty of wildlife.",
    sections: [
      {
        title: "A valley brought back to life",
        body: "Sariska's forests, cliffs and lakes cover about 880 sq km. After tigers were relocated from Ranthambore, the reserve became a symbol of India's wildlife comeback.",
      },
      {
        title: "Beyond the big cats",
        body: "Leopards, sambar, chital, wild boar and langurs are common. Visit Kankwari Fort and the Neelkanth temples for history inside the forest.",
      },
      {
        title: "Easy weekend trip",
        body: "Sariska is about 2.5 hours from Jaipur and 3.5 hours from Delhi, ideal for a weekend. We handle transfers, stays and permits end to end.",
      },
    ],
    highlights: ["Tiger reintroduction success story", "Historic Kankwari Fort", "Quiet, uncrowded trails", "Easy from Jaipur & Delhi"],
    timings: defaultTimings,
    pricing: {
      rows: [
        { type: "Gypsy Safari (Sharing)", subtitle: "Per Person", indian: "₹2,500", nonIndian: "₹4,500" },
        { type: "Full Private Gypsy", subtitle: "6 Guests", indian: "₹15,000", nonIndian: "₹27,000" },
        { type: "Canter Safari (Sharing)", subtitle: "Per Person", indian: "₹1,800", nonIndian: "₹3,500" },
      ],
      notes: tigerReserveNotes,
    },
    includes: ["Safari permit & booking", "Jaipur ⇄ Sariska transfers", "Open safari gypsy", "Expert naturalist guide", "Stay options"],
    image: "/images/our-safari-location/sarikha-animal.webp",
    imageWide: "/images/our-safari-location/sariska-animal-landscape.webp",
    gallery: [
      { src: "/images/sariska/Royal Bengal Tiger.webp", alt: "Sariska Tiger Safari – Royal Bengal tiger" },
      { src: "/images/sariska/  Open Gypsy Jeep Safari .webp", alt: "Sariska Tiger Safari – open gypsy jeep safari" },
      { src: "/images/sariska/Historic Kankwari Fort.webp", alt: "Sariska Tiger Safari – historic Kankwari Fort" },
      { src: "/images/sariska/Indian Leopard.webp", alt: "Sariska Tiger Safari – Indian leopard" },
      { src: "/images/sariska/Indian Peacock & Birdlife.webp", alt: "Sariska Tiger Safari – Indian peacock and birdlife" },
    ],
    faq: [
      { q: "Are tiger sightings common in Sariska?", a: "Sightings are less frequent than Ranthambore but the reserve is peaceful and rich in other wildlife. Multiple safaris improve your chances." },
      { q: "What is the Sariska Tiger Safari price for Gypsy and Canter?", a: "Sharing Gypsy (up to 6 guests) is ₹2,500 per person for Indian guests (₹4,500 Non-Indian), or ₹15,000 / ₹27,000 for a full private Gypsy. Sharing Canter (up to 20 guests) is ₹1,800 for Indian guests and ₹3,500 for Non-Indian guests." },
      { q: "Can I do Sariska as a day trip?", a: "Yes. We offer same-day trips from Jaipur with a morning or evening safari." },
      { q: "What else can we see in Sariska Tiger Reserve?", a: "Besides Bengal tigers and leopards, guests frequently spot sambar, chital, langurs, peafowl and historic sites like Kankwari Fort." },
    ],
  },
  {
    slug: "elephant-village-hathi-gaon",
    name: "Elephant Village (Hathi Gaon)",
    short: "Hathi Gaon",
    animal: "Elephant",
    tag: "Family favourite",
    location: "Hathi Gaon, Amer, Jaipur, Rajasthan",
    city: "Jaipur",
    mapQuery: "Hathi Gaon Elephant Village, Amer, Jaipur, Rajasthan",
    lon: 75.88,
    lat: 27.0,
    duration: "1 – 1.5 hours (90 mins)",
    bestTime: "All year (mornings are best)",
    rating: 4.8,
    intro:
      "Enjoy a memorable Elephant Interaction Experience with these gentle giants at Hathi Gaon near Amer Fort. All seven activities—from introduction and language learning to bathing, feeding, village ride, walking, and painting—are covered within 1 to 1.5 hours.",
    sections: [
      {
        title: "Home of Amer's elephants",
        body: "Built for the elephants of Amer and their mahouts, Hathi Gaon is set among ponds and hills just outside Jaipur. It is a unique and memorable experience for families, couples and children.",
      },
      {
        title: "7 Activities Included (90 minutes total)",
        body: "1. Introduction – Meet and interact with elephants. 2. Language Learning – Learn how to communicate with elephants. 3. Bathing – Enjoy washing and bathing the elephants. 4. Feeding – Feed elephants their favourite food. 5. Village Ride – Enjoy an elephant ride through the village. 6. Walking – Take a peaceful walk alongside the elephants. 7. Painting – Enjoy a fun and creative painting activity.",
      },
      {
        title: "Pair it with Amer Fort",
        body: "Combine your visit with Amer Fort, Panna Meena ka Kund and Jal Mahal for a perfect half-day in old Jaipur. Our chauffeur takes care of everything.",
      },
    ],
    highlights: [
      "Introduction & Elephant Language Learning",
      "Bathing & Feeding Favourite Food",
      "Village Ride & Peaceful Walk Alongside",
      "Creative Elephant Painting (All 7 in ~90 mins)",
    ],
    timings: [
      { label: "Morning session", value: "8:00 AM – 11:00 AM" },
      { label: "Afternoon session", value: "2:00 PM – 5:00 PM" },
    ],
    pricing: {
      rows: [
        { type: "Elephant Interaction Experience", subtitle: "Per Person (All 7 Activities)", indian: "₹4,500", nonIndian: "₹6,000" },
      ],
      notes: [
        "Duration: Approximately 1 to 1.5 hours (90 minutes total for all activities).",
        "All seven activities (Introduction, Language Learning, Bathing, Feeding, Village Ride, Walking, and Painting) are included.",
        "A unique and memorable experience for families, couples and children.",
      ],
    },
    includes: [
      "Introduction & Language Learning",
      "Elephant Bathing & Feeding",
      "Village Ride & Walking Alongside",
      "Creative Painting Activity",
      "Hotel pick-up & drop (on request)",
    ],
    image: "/images/our-safari-location/hathi-gaon-animal.webp",
    imageWide: "/images/our-safari-location/hathi-gaon-animal-landscpae.webp",
    gallery: [
      { src: "/images/hathi gaon /Indian Elephant.webp", alt: "Elephant Village Hathi Gaon – Indian elephant" },
      { src: "/images/hathi gaon /Elephant Bathing Experience.webp", alt: "Elephant Village Hathi Gaon – elephant bathing experience" },
      { src: "/images/hathi gaon /Elephant Feeding Experience.webp", alt: "Elephant Village Hathi Gaon – elephant feeding experience" },
      { src: "/images/hathi gaon /Mahout & Elephant Bond.webp", alt: "Elephant Village Hathi Gaon – mahout and elephant bond" },
      { src: "/images/our-safari-location/hathi-gaon-animal.webp", alt: "Elephant Village Hathi Gaon – Amer elephant village" },
    ],
    faq: [
      { q: "Is it suitable for young children?", a: "Yes. It is one of our most popular family experiences, always supervised by experienced mahouts." },
      { q: "What are the best timings to visit Hathi Gaon Elephant Village?", a: "Morning sessions (8:00 AM – 11:00 AM) are cooler and great for elephant feeding and bathing, while afternoon sessions run from 2:00 PM – 5:00 PM." },
      { q: "What is the Hathi Gaon Elephant Interaction Experience price?", a: "The experience is ₹4,500 per person for Indian guests and ₹6,000 per person for Non-Indian guests, covering all 7 activities." },
      { q: "How long does the Hathi Gaon experience take?", a: "Approximately 1 to 1.5 hours (90 minutes total) covering Introduction, Language Learning, Bathing, Feeding, Village Ride, Walking, and Painting." },
    ],
  },
];

export const getSafari = (slug: string) => safaris.find((s) => s.slug === slug);
