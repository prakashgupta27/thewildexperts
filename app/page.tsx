import type { Metadata } from "next";
import Link from "next/link";
import HeroMap from "@/components/HeroMap";
import SafariFinder from "@/components/SafariFinder";
import SafariChase from "@/components/SafariChase";
import { Contact, Facilities, Locations, Reviews, SafariGrid, Stats, Timings } from "@/components/Sections";
import { ArrowIcon } from "@/components/Icons";
import { safaris } from "@/lib/safaris";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Wild Experts | Jhalana, Amagarh, Ranthambore & Sariska Safari Booking",
  description:
    "Book Jhalana & Amagarh leopard safaris in Jaipur, Ranthambore & Sariska tiger safaris, and Hathi Gaon Elephant Village with The Wild Experts. Transparent gypsy & canter prices.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Wild Experts | Rajasthan Wildlife Safaris",
    description: site.description,
    url: "/",
    images: [{ url: site.image, alt: "Leopard resting in Jhalana forest, Jaipur" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wild Experts | Rajasthan Wildlife Safaris",
    description: site.description,
    images: [site.image],
  },
};

export default function Home() {
  return (
    <>
      <section className="hero topo-bg" id="welcome">
        <div className="geo-shapes" aria-hidden>
          <span className="geo-shape geo-shape--tri" />
          <span className="geo-shape geo-shape--dots" />
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow eyebrow--hot">Plan it, book it, live it…</span>
            <h1>
              Your <em>Rajasthan</em>
              <br /> Wildlife Safari
            </h1>
            <p className="hero__lead">
              Leopards in the Aravalli hills, tigers among ancient ruins and gentle elephants at Amer.
              The Wild Experts plan every moment, from permits to pick-ups.
            </p>
            <SafariFinder options={safaris.map(({ slug, name }) => ({ slug, name }))} />
            <div className="hero__links">
              <Link href="/safaris" className="link-arrow">All safari details <ArrowIcon /></Link>
              <Link href="#contact" className="link-arrow">Talk to an expert <ArrowIcon /></Link>
            </div>
          </div>
          <HeroMap />
        </div>
      </section>

      <Stats />
      {/* <SafariChase /> */}
      <SafariGrid />
      <Timings />
      <Facilities />
      <Reviews />
      <Locations />
      <Contact />
    </>
  );
}