// Central place for brand + contact details. Edit these values once and
// every page (header, footer, contact section, SEO tags) picks them up.

export const site = {
  name: "The Wild Experts",
  shortName: "Wild Experts",
  tagline: "Rajasthan's trusted wildlife safari experts",
  // TODO: replace with your real domain before going live (used for SEO, sitemap, OG tags)
  url: "https://www.thewildexperts.com",
  description:
    "Book Jhalana & Amagarh leopard safaris, Ranthambore & Sariska tiger safaris and the Elephant Village in Jaipur with The Wild Experts. 20+ years of experience, 500+ happy guests, luxury vehicles, chauffeur service, food & stay.",
  // TODO: replace with your real contact details
  phone: "+91 8239700018",
  phoneHref: "tel:+8239700018",
  whatsapp: "8239700018", // country code + number, digits only
  email: "info@thewildexperts.com",
  address: "Jaipur, Rajasthan, India",
  logo: "/images/logo.png",
  image: "/images/our-safari-location/jhalana-animal-landscape.webp",
  hours: "Open 7 days · 5:00 AM – 10:00 PM",
} as const;

export const whatsappLink = (text = "Hi The Wild Experts, I want to book a safari.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { href: "/", label: "Welcome" },
  { href: "/about", label: "About Us" },
  { href: "/safaris", label: "Safari Details" },
  { href: "/stays", label: "Stays" },
] as const;
