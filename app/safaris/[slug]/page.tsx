import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import OverviewCard from "@/components/OverviewCard";
import { SafariCard, SectionHead, Stars } from "@/components/Sections";
import {
  ArrowIcon, CalendarIcon, CheckIcon, ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon,
} from "@/components/Icons";
import { getSafari, safaris } from "@/lib/safaris";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return safaris.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/safaris/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSafari(slug);
  if (!s) return {};
  const description = `${s.intro.slice(0, 145)}… Book with The Wild Expert: price list, timings, location & FAQs.`;
  return {
    title: `${s.name} – Price, Timings & Booking`,
    description,
    alternates: { canonical: `/safaris/${s.slug}` },
    openGraph: {
      title: `${s.name} – Price, Timings & Booking | The Wild Expert`,
      description,
      url: `/safaris/${s.slug}`,
      images: [{ url: s.gallery[0].src, alt: s.gallery[0].alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.name} – Price, Timings & Booking`,
      description,
      images: [s.gallery[0].src],
    },
  };
}

export default function SafariPage({ params }: PageProps<"/safaris/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <SafariDetail params={params} />
    </Suspense>
  );
}

function DetailSkeleton() {
  return (
    <section className="detail-hero topo-bg" aria-busy="true">
      <div className="container">
        <div className="skeleton skeleton--line" style={{ width: "30%" }} />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--gallery" />
      </div>
    </section>
  );
}

async function SafariDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSafari(slug);
  if (!s) notFound();

  const others = safaris.filter((o) => o.slug !== s.slug).slice(0, 3);

  const parseInr = (val: string) => val.replace(/[^\d]/g, "");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: s.name,
      description: s.intro,
      image: s.gallery.map((g) => `${site.url}${g.src}`),
      touristType: "Wildlife enthusiasts",
      provider: { "@type": "TravelAgency", name: site.name, url: site.url, telephone: site.phone },
      itinerary: { "@type": "TouristAttraction", name: s.name, address: s.location },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(s.rating),
        reviewCount: "120",
      },
      ...(s.pricing
        ? {
            offers: s.pricing.rows.map((row) => ({
              "@type": "Offer",
              name: `${row.type} – ${row.subtitle} (Indian Guests)`,
              price: parseInr(row.indian),
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              url: `${site.url}/safaris/${s.slug}`,
            })),
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Safari Details", item: `${site.url}/safaris` },
        { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/safaris/${s.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="detail-hero topo-bg">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <Link href="/safaris">Safari Details</Link> <span>/</span> <b>{s.short}</b>
          </nav>
          <div className="detail-hero__head">
            <div>
              <span className="eyebrow eyebrow--hot">{s.animal} safari · {s.city}</span>
              <h1>{s.name}</h1>
              <p className="detail-hero__loc"><PinIcon /> {s.location}</p>
            </div>
            <div className="detail-hero__rating">
              <Stars value={s.rating} />
              <strong>{s.rating}</strong>
              <span>Guest rating</span>
            </div>
          </div>
          <Gallery images={s.gallery} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container detail__grid">
          <article className="detail__content">
            <p className="detail__intro" data-reveal>{s.intro}</p>

            <div className="detail__facts" data-reveal>
              <div><ClockIcon /><span>Duration</span><b>{s.duration}</b></div>
              <div><CalendarIcon /><span>Best time</span><b>{s.bestTime}</b></div>
              <div><PinIcon /><span>Base city</span><b>{s.city}</b></div>
            </div>

            <div data-reveal>
              <OverviewCard title={`About ${s.name}`} text={s.overview} />
            </div>

            {s.sections.map((sec, i) => (
              <div key={sec.title} className="detail__block" data-reveal>
                <span className="detail__num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{sec.title}</h2>
                <p>{sec.body}</p>
              </div>
            ))}

            <div className="detail__block" data-reveal>
              <h2>Highlights</h2>
              <ul className="check-list check-list--grid">
                {s.highlights.map((h) => <li key={h}><CheckIcon /> {h}</li>)}
              </ul>
            </div>

            <div className="detail__block" data-reveal>
              <h2>Safari timings</h2>
              <ul className="timings__list">
                {s.timings.map((t) => (
                  <li key={t.label}><span><ClockIcon /> {t.label}</span><b>{t.value}</b></li>
                ))}
              </ul>
              <p className="detail__note">Timings follow the Rajasthan Forest Department schedule and may change. We confirm them when you book.</p>
            </div>

            {s.pricing && (
              <div className="detail__block" data-reveal>
                <h2>Safari price list</h2>
                <div className="price-card">
                  <table className="price-table">
                    <thead>
                      <tr>
                        <th scope="col">Safari Type</th>
                        <th scope="col">Indian Guests</th>
                        <th scope="col">Non-Indian Guests</th>
                      </tr>
                    </thead>
                    <tbody>
                      {s.pricing.rows.map((row) => (
                        <tr key={row.type}>
                          <td>
                            <strong>{row.type}</strong>
                            <span>{row.subtitle}</span>
                          </td>
                          <td><b>{row.indian}</b></td>
                          <td><b>{row.nonIndian}</b></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="price-notes">
                    <h3>Important Details</h3>
                    <ul>
                      {s.pricing.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* <div className="detail__block" data-reveal>
              <h2>Location</h2>
              <div className="detail__map">
                <iframe
                  title={`Google Map – ${s.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&z=13&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div> */}

            <div className="detail__block" data-reveal>
              <h2>Frequently asked questions</h2>
              <div className="faq">
                {s.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </article>

          <aside className="detail__aside">
            <div className="book-card">
              <span className="eyebrow">Book this safari</span>
              <h3>{s.name}</h3>
              <ul className="book-card__list">
                {s.includes.map((inc) => <li key={inc}><CheckIcon /> {inc}</li>)}
              </ul>
              <a href={whatsappLink(`Hi ${site.name}, I want to book the ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--block">
                <WhatsAppIcon className="btn__icon" /> Book on WhatsApp
              </a>
              <a href={site.phoneHref} className="btn btn--ghost btn--block"><PhoneIcon className="btn__icon" /> {site.phone}</a>
              <p className="book-card__note">No payment needed to enquire. We confirm availability first.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Keep exploring" title="You may also" accent="love" />
          <div className="safari-grid">
            {others.map((o, i) => <SafariCard key={o.slug} s={o} i={i} />)}
          </div>
          <div className="center-cta">
            <Link href="/safaris" className="btn btn--dark">See all safaris <ArrowIcon className="btn__icon" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
