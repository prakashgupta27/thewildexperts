import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/Sections";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Stays – Private Villas for Your Rajasthan Safari",
  description:
    "Stay in private villas with pools, lawns and hill views, close to Jhalana, Amagarh, Ranthambore and Sariska. The Wild Experts plans your stay, meals and transfers with your safari.",
  alternates: { canonical: "/stays" },
  openGraph: { images: [{ url: "/images/stays.webp", alt: "Private hillside villa with a pool and lawn" }] },
};

// TODO: swap in a real photo per card (put them in /public/images/stays/...).
// Every card uses the same photo for now, cropped differently via `focus`.
const img = "/images/stays.webp";

const cards = [
  { key: "villa", title: "Private villas", focus: "45% 40%", text: "Whole villas just for your group, with spacious rooms, open terraces and complete privacy after a day in the wild." },
  { key: "pool", title: "Pool & lawns", focus: "78% 50%", text: "Unwind by the pool or on wide green lawns, the perfect slow afternoon between morning and evening safaris." },
  { key: "near", title: "Close to the parks", focus: "20% 70%", text: "Stays picked for short drives to Jhalana, Amagarh, Ranthambore and Sariska, so early starts stay easy." },
  { key: "food", title: "Meals your way", focus: "60% 85%", text: "Home-style Rajasthani food, breakfast before the safari and bonfire dinners, arranged around your plans." },
  { key: "full", title: "Safari + stay, planned together", focus: "50% 45%", text: "One booking for villa, safari permits, chauffeur and transfers, designed so every part of your trip just works." },
] as const;

const included = [
  "Villa matched to your group size and budget",
  "Check-in timed around your safari slots",
  "Pick-up and drop by our chauffeurs",
  "Meals and special requests arranged in advance",
];

function StayCard({ c, priority = false }: { c: (typeof cards)[number]; priority?: boolean }) {
  return (
    <article className={`stay-card stay-card--${c.key}`} data-reveal>
      <Image src={img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw" style={{ objectPosition: c.focus }} priority={priority} />
      <div className="stay-card__body">
        <h3>{c.title}</h3>
        <p>{c.text}</p>
      </div>
    </article>
  );
}

export default function StaysPage() {
  const [villa, pool, near, food, full] = cards;
  return (
    <>
      <section className="page-hero topo-bg">
        <div className="container">
          <SectionHead
            eyebrow="Stays"
            title="Villas for your"
            accent="stay"
            text="Private villas with pools, lawns and hill views, close to the parks. We plan your stay together with your safari, so you just arrive and relax."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container stays-mosaic">
          <div className="stays-mosaic__col">
            <StayCard c={villa} priority />
            <StayCard c={near} />
          </div>
          <div className="stays-mosaic__col stays-mosaic__col--offset">
            <StayCard c={pool} />
            <StayCard c={food} />
          </div>
          <div className="stays-mosaic__col">
            <StayCard c={full} />
          </div>
        </div>
      </section>

      <section className="section section--tight stays-cta">
        <div className="container stays-cta__inner" data-reveal>
          <div>
            <SectionHead eyebrow="How it works" title="Tell us your dates," accent="we handle the rest" center={false} />
            <ul className="check-list">
              {included.map((v) => (
                <li key={v}><CheckIcon /> {v}</li>
              ))}
            </ul>
          </div>
          <div className="stays-cta__actions">
            <a href={whatsappLink("Hi The Wild Experts, I want to book a villa stay with my safari.")} className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="btn__icon" /> Ask about stays
            </a>
            <Link href="/safaris" className="btn btn--ghost">Pair it with a safari <ArrowIcon className="btn__icon" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
