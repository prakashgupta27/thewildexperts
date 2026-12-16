import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Facilities, Reviews, SectionHead, Stats } from "@/components/Sections";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us – Rajasthan Safari Experts Since 20+ Years",
  description:
    "Meet The Wild Experts: a Jaipur-based team with 20+ years of wildlife safari experience and 500+ happy guests. Local naturalists, luxury vehicles, chauffeurs, food and stay.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About The Wild Experts | Jaipur Wildlife Safari Specialists",
    description:
      "20+ years of Rajasthan wildlife safari expertise, 500+ happy guests, local naturalists, luxury vehicles and curated stays.",
    url: "/about",
    images: [{ url: site.image, alt: "Leopard on a Rajasthan safari" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About The Wild Experts | Jaipur Wildlife Safari Specialists",
    description: "20+ years of Rajasthan wildlife safari expertise and 500+ happy guests.",
    images: [site.image],
  },
};

const values = [
  "Local naturalists who track wildlife every day",
  "Honest, transparent pricing with no hidden costs",
  "Forest-department-approved, responsible safaris",
  "One team for safari, stay, food and travel",
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero topo-bg">
        <div className="container">
          <SectionHead
            eyebrow="About us"
            title="Born in Rajasthan,"
            accent="raised in the wild"
            text="For over two decades we have shown travellers the leopards, tigers and elephants of Rajasthan, with the warmth of local hospitality."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container about__grid">
          <div className="about__media" data-reveal>
            <div className="geo-frame geo-frame--alt">
              <Image src={site.image} alt="Leopard in the wild, photographed on one of our Rajasthan safaris" fill sizes="(max-width: 900px) 100vw, 540px" priority />
            </div>
            <div className="about__badge">
              <strong>20+</strong>
              <span>years in the wild</span>
            </div>
          </div>
          <div data-reveal>
            <SectionHead eyebrow="Our story" title="Safaris planned by people who" accent="love the wild" center={false} />
            <p className="about__text">
              The Wild Experts began with a simple idea: a wildlife safari should feel effortless for the guest and
              respectful to the forest. What started as a few jeeps in Jaipur is now a trusted team of naturalists,
              drivers, chauffeurs and planners serving guests from across India and the world.
            </p>
            <p className="about__text">
              Today we run leopard safaris in Jhalana and Amagarh, tiger safaris in Ranthambore and Sariska, and family
              experiences at the Elephant Village in Amer, along with stays, meals and luxury transfers.
            </p>
            <ul className="check-list">
              {values.map((v) => (
                <li key={v}><CheckIcon /> {v}</li>
              ))}
            </ul>
            <Link href="/safaris" className="btn btn--primary">Explore our safaris <ArrowIcon className="btn__icon" /></Link>
          </div>
        </div>
      </section>

      <Stats />
      <Facilities />
      <Reviews />
    </>
  );
}
