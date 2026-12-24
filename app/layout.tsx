import type { Metadata, Viewport } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { safaris } from "@/lib/safaris";
import { WhatsAppIcon } from "@/components/Icons";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c130f",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Wild Expert | Leopard & Tiger Safari in Jaipur, Rajasthan",
    template: "%s | The Wild Expert",
  },
  description: site.description,
  keywords: [
    "Jhalana leopard safari",
    "Amagarh leopard safari",
    "Ranthambore tiger safari",
    "Sariska tiger safari",
    "Elephant village Jaipur",
    "Hathi Gaon Amer",
    "Jaipur safari booking",
    "Rajasthan wildlife safari",
    "leopard safari Jaipur",
    "tiger safari Rajasthan",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  icons: { icon: site.logo, apple: site.logo },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "The Wild Expert | Rajasthan Wildlife Safaris",
    description: site.description,
    images: [{ url: site.image, alt: "Leopard resting in Jhalana forest, Jaipur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wild Expert | Rajasthan Wildlife Safaris",
    description: site.description,
    images: [site.image],
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  url: site.url,
  logo: `${site.url}${site.logo}`,
  image: `${site.url}${site.image}`,
  description: site.description,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  areaServed: "Rajasthan, India",
  priceRange: "₹1,500 – ₹39,000",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "05:00",
    closes: "22:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500",
  },
  makesOffer: safaris.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "TouristTrip", name: s.name, url: `${site.url}/safaris/${s.slug}` },
  })),
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-theme="dark" className={`${poppins.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <a
          href={whatsappLink()}
          className="wa-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
        <Reveal />
      </body>
    </html>
  );
}
