import type { Metadata } from "next";
import { SafariCard, SectionHead, Locations, Contact } from "@/components/Sections";
import { safaris } from "@/lib/safaris";

export const metadata: Metadata = {
  title: "Safari Details – Jhalana, Amagarh, Ranthambore, Sariska & Hathi Gaon",
  description:
    "Compare all Rajasthan safaris by The Wild Experts: Jhalana & Amagarh leopard safaris, Ranthambore & Sariska tiger safaris and the Elephant Village in Amer. Timings, locations and booking.",
  alternates: { canonical: "/safaris" },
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
