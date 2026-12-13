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
  includes: string[];
  image: string;
  /** landscape version, used for wide (desktop) backgrounds */
  imageWide: string;
  gallery: { src: string; alt: string }[];
  faq: { q: string; a: string }[];
};

const gallery = (img: string, name: string) => [
  { src: img, alt: `${name} – wildlife sighting` },
  { src: img, alt: `${name} – safari jeep trail` },
  { src: img, alt: `${name} – golden hour in the forest` },
  { src: img, alt: `${name} – close encounter` },
  { src: img, alt: `${name} – guests on safari` },
];

const defaultTimings = [
  { label: "Morning shift (Oct – Mar)", value: "6:30 AM – 9:30 AM" },
  { label: "Evening shift (Oct – Mar)", value: "2:30 PM – 5:30 PM" },
  { label: "Morning shift (Apr – Jun)", value: "6:00 AM – 9:00 AM" },
  { label: "Evening shift (Apr – Jun)", value: "3:30 PM – 6:30 PM" },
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
    includes: ["Safari permit & booking", "Hotel pick-up & drop", "Open safari gypsy", "Expert naturalist guide", "Water & snacks"],
    image: "/images/our-safari-location/jhalana-animal.jpg",
    imageWide: "/images/our-safari-location/jhalana-animal-landscape.jpg",
    gallery: gallery("/images/our-safari-location/jhalana-animal.jpg", "Jhalana Leopard Safari"),
    faq: [
      { q: "What are the chances of seeing a leopard?", a: "Jhalana has one of the highest sighting rates in India. While nature is never guaranteed, most of our guests see a leopard within one or two drives." },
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
    includes: ["Safari permit & booking", "Hotel pick-up & drop", "Open safari gypsy", "Expert naturalist guide", "Water & snacks"],
    image: "/images/our-safari-location/amagarh-animal.jpg",
    imageWide: "/images/our-safari-location/amagarh-animal-landscape.png",
    gallery: gallery("/images/our-safari-location/amagarh-animal.jpg", "Amagarh Leopard Safari"),
    faq: [
      { q: "How is Amagarh different from Jhalana?", a: "Amagarh is hillier and quieter with fewer vehicles. Jhalana has slightly higher sighting rates. Both are excellent." },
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
    includes: ["Zone booking & permits", "Jaipur ⇄ Ranthambore transfers", "Gypsy or canter safari", "Hotel stay options", "Meals on request"],
    image: "/images/our-safari-location/ranthambore-animal.jpg",
    imageWide: "/images/our-safari-location/ranthambore-animal-landscape.jpg",
    gallery: gallery("/images/our-safari-location/ranthambore-animal.jpg", "Ranthambore Tiger Safari"),
    faq: [
      { q: "How far is Ranthambore from Jaipur?", a: "About 160 km, roughly 3 hours by road. We provide luxury vehicles with chauffeurs for the transfer." },
      { q: "Which zone is best?", a: "Zones 1–6 are core areas with frequent tiger sightings. We book the best available zone for your dates." },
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
    includes: ["Safari permit & booking", "Jaipur ⇄ Sariska transfers", "Open safari gypsy", "Expert naturalist guide", "Stay options"],
    image: "/images/our-safari-location/sarikha-animal.jpg",
    imageWide: "/images/our-safari-location/sariska-animal-landscape.jpg",
    gallery: gallery("/images/our-safari-location/sarikha-animal.jpg", "Sariska Tiger Safari"),
    faq: [
      { q: "Are tiger sightings common in Sariska?", a: "Sightings are less frequent than Ranthambore but the reserve is peaceful and rich in other wildlife. Multiple safaris improve your chances." },
      { q: "Can I do Sariska as a day trip?", a: "Yes. We offer same-day trips from Jaipur with a morning or evening safari." },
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
    duration: "2 – 3 hours",
    bestTime: "All year (mornings are best)",
    rating: 4.8,
    intro:
      "Meet Jaipur's gentle giants at Hathi Gaon, the elephant village near Amer Fort. Feed, bathe and learn about elephants from the families who have cared for them for generations.",
    sections: [
      {
        title: "Home of Amer's elephants",
        body: "Built for the elephants of Amer and their mahouts, Hathi Gaon is set among ponds and hills just outside Jaipur. It is a calm, hands-on experience loved by families.",
      },
      {
        title: "What you'll do",
        body: "Feed elephants fruit and sugarcane, help bathe them in the pond, paint with natural colours (on request) and hear stories from the mahouts about elephant care.",
      },
      {
        title: "Pair it with Amer Fort",
        body: "Combine your visit with Amer Fort, Panna Meena ka Kund and Jal Mahal for a perfect half-day in old Jaipur. Our chauffeur takes care of everything.",
      },
    ],
    highlights: ["Hands-on feeding & bathing", "Ideal for kids & families", "5 minutes from Amer Fort", "Respectful, guided experience"],
    timings: [
      { label: "Morning session", value: "8:00 AM – 11:00 AM" },
      { label: "Afternoon session", value: "2:00 PM – 5:00 PM" },
    ],
    includes: ["Entry & activity booking", "Hotel pick-up & drop", "Guide & mahout interaction", "Fruit for feeding", "Water & snacks"],
    image: "/images/our-safari-location/hathi-gaon-animal.jpg",
    imageWide: "/images/our-safari-location/hathi-gaon-animal-landscpae.jpg",
    gallery: gallery("/images/our-safari-location/hathi-gaon-animal.jpg", "Elephant Village Hathi Gaon"),
    faq: [
      { q: "Is it suitable for young children?", a: "Yes. It is one of our most popular family experiences, always supervised by experienced mahouts." },
      { q: "How long should I plan?", a: "Two to three hours is ideal. Add Amer Fort to make it a half-day trip." },
    ],
  },
];

export const getSafari = (slug: string) => safaris.find((s) => s.slug === slug);
