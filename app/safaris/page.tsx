import type { Metadata } from "next";
import { SafariCard, SectionHead, Locations, Contact } from "@/components/Sections";
import { safaris } from "@/lib/safaris";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Safari Details – Jhalana, Amagarh, Ranthambore, Sariska & Hathi Gaon",
  description:
    "Compare all Rajasthan safaris by The Wild Experts: Jhalana & Amagarh leopard safaris, Ranthambore & Sariska tiger safaris and the Elephant Village in Amer. Prices, timings, locations and booking.",
  alternates: { canonical: "/safaris" },
  openGraph: {
    title: "All Rajasthan Safaris | The Wild Experts",
    description:
      "Compare Jhalana, Amagarh, Ranthambore, Sariska and Hathi Gaon safaris with gypsy & canter pricing, timings and instant booking.",
    url: "/safaris",
    images: [{ url: site.image, alt: "Rajasthan wildlife safari" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Rajasthan Safaris | The Wild Experts",
    description: "Compare Jhalana, Amagarh, Ranthambore, Sariska and Hathi Gaon safaris.",
    images: [site.image],
  },
};

export default function SafarisPage() {
  return (
    <>
      <section className="page-hero topo-bg">
        <div className="container">
          <SectionHead
            eyebrow="Safari details"
            title="Every safari,"
            accent="one expert team"
            text="Five handpicked wildlife experiences across Rajasthan. Tap any safari for photos, timings, location and FAQs."
          />
        </div>
      </section>
      <section className="section section--tight">
        <div className="container safari-grid safari-grid--five">
          {safaris.map((s, i) => (
            <SafariCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </section>
      <Locations />
      <Contact />
    </>
  );
}
