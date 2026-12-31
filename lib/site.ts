// Central place for brand + contact details. Edit these values once and
// every page (header, footer, contact section, SEO tags) picks them up.

export const site = {
  name: "The Wild Expert",
  shortName: "Wild Expert",
  tagline: "Rajasthan's trusted wildlife safari experts",
  url: "https://www.thewildexpert.com",
  description:
    "Book Jhalana & Amagarh leopard safaris, Ranthambore & Sariska tiger safaris and the Elephant Village in Jaipur with The Wild Expert. 20+ years of experience, 500+ happy guests, luxury vehicles, chauffeur service, food & stay.",
  phone: "+91 9257092918",
  phoneHref: "tel:+919257092918",
  whatsapp: "919257092918", // country code + number, digits only
  email: "info@thewildexpert.com",
  address: "Jaipur, Rajasthan, India",
  logo: "/images/logo.png",
  image: "/images/our-safari-location/jhalana-animal-landscape.webp",
  hours: "Open 7 days · 5:00 AM – 10:00 PM",
} as const;

export const whatsappLink = (text = "Hi The Wild Expert, I want to book a safari.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { href: "/", label: "Welcome" },
  { href: "/about", label: "About Us" },
  { href: "/safaris", label: "Safari Details" },
  { href: "/stays", label: "Stays" },
] as const;
