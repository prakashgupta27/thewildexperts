import Image from "next/image";
import Link from "next/link";
import { safaris, type Safari } from "@/lib/safaris";
import { site, whatsappLink } from "@/lib/site";
import ContactForm from "./ContactForm";
import MapExplorer from "./MapExplorer";
import Slider from "./Slider";
import {
  ArrowIcon, AwardIcon, CalendarIcon, CarIcon, ClockIcon, DriverIcon, HotelIcon,
  JeepIcon, PinIcon, QuoteIcon, SmileIcon, StarIcon, SupportIcon,
} from "./Icons";

/* ---------- Shared bits ---------- */

export function SectionHead({ eyebrow, title, accent, text, center = true }: {
  eyebrow: string; title: string; accent?: string; text?: string; center?: boolean;
}) {
  return (
    <div className={`section-head ${center ? "section-head--center" : ""}`} data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} {accent && <em>{accent}</em>}
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} className={i < Math.round(value) ? "" : "is-off"} />
      ))}
    </span>
  );
}

/* ---------- Stats ---------- */

const stats = [
  { icon: "quality", num: "20", unit: "+", label: "Years on the trails", note: "Two decades of dawn drives through the Aravallis." },
  { icon: "rating", num: "500", unit: "+", label: "Happy guests", note: "Families, photographers and first-timers from all over." },
  { icon: "destination", num: "05", unit: "", label: "Wild destinations", note: "Leopards, tigers and elephants, a short drive from Jaipur." },
  { icon: "rate", num: "4.9", unit: "/5", label: "Guest rating", note: "What our travellers say after the jeep stops." },
];

export function Stats() {
  return (
    <section className="stats" aria-label="The Wild Experts in numbers">
      <div className="container stats__wrap">
        <p className="stats__intro" data-reveal>
          <span className="eyebrow">By the numbers</span>
          A small Jaipur team that has been reading pugmarks and planning safaris for <em>over twenty years</em>.
        </p>
        <div className="stats__grid">
          {stats.map((s, i) => (
            <div key={s.label} className="stat" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <span
                className="stat__icon"
                aria-hidden
                style={{ "--icon": `url(/images/icons/sm/${s.icon}.png)` } as React.CSSProperties}
              />
              <p className="stat__num">
                {s.num}
                {s.unit && <span>{s.unit}</span>}
              </p>
              <p className="stat__label">{s.label}</p>
              <p className="stat__note">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Safari cards ---------- */

export function SafariCard({ s, i = 0 }: { s: Safari; i?: number }) {
  return (
    <article className="safari-card" data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
      <Link href={`/safaris/${s.slug}`} className="safari-card__link" aria-label={`${s.name} – view details`}>
        <div className="safari-card__media">
          <Image src={s.gallery[0].src} alt={s.gallery[0].alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px" />
          <span className="safari-card__tag">{s.tag}</span>
          <span className="safari-card__animal">{s.animal}</span>
        </div>
        <div className="safari-card__body">
          <div className="safari-card__meta">
            <Stars value={s.rating} /> <b>{s.rating}</b>
          </div>
          <h3>{s.name}</h3>
          <p className="safari-card__loc"><PinIcon /> {s.location}</p>
          <div className="safari-card__foot">
            <span><ClockIcon /> {s.duration}</span>
            <span className="safari-card__cta">Details <ArrowIcon /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function SafariGrid() {
  return (
    <section className="section" id="safaris">
      <div className="container">
        <SectionHead
          eyebrow="Our safaris"
          title="Choose your"
          accent="wild adventure"
          text="From urban leopards in Jaipur to the tigers of Ranthambore, every safari is planned end to end by our local experts."
        />
        <div className="safari-grid safari-grid--five">
          {safaris.map((s, i) => (
            <SafariCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Timings ---------- */

export function Timings() {
  const rows = [
    { label: "Morning safari (winter)", time: "6:30 AM – 9:30 AM" },
    { label: "Evening safari (winter)", time: "2:30 PM – 5:30 PM" },
    { label: "Morning safari (summer)", time: "6:00 AM – 9:00 AM" },
    { label: "Evening safari (summer)", time: "3:30 PM – 6:30 PM" },
    { label: "Elephant Village", time: "8:00 AM – 5:00 PM" },
  ];
  return (
    <section className="section timings topo-bg">
      <div className="container timings__grid">
        <div className="timings__media" data-reveal>
          <div className="geo-frame">
            <Image src={site.image} alt="Leopard resting on a mound in Jhalana forest, Jaipur" fill sizes="(max-width: 900px) 100vw, 520px" />
          </div>
          <div className="timings__chip">
            <span className="timings__chip-icon" aria-hidden />
            <div>
              <strong>Available 24/7</strong>
              <span>Call or WhatsApp anytime</span>
            </div>
          </div>
        </div>

        <div data-reveal>
          <SectionHead eyebrow="Plan your day" title="Our timings &" accent="facilities" center={false}
            text="Safari shifts follow the Rajasthan Forest Department schedule and change with the season. We confirm exact timings when you book." />
          <ul className="timings__list">
            {rows.map((r) => (
              <li key={r.label}>
                <span><ClockIcon /> {r.label}</span>
                <b>{r.time}</b>
              </li>
            ))}
          </ul>
          <div className="timings__pills">
            <span><CalendarIcon /> Open 7 days a week</span>
            <span><HotelIcon /> Hotel pick-up & drop</span>
            <span><JeepIcon /> Gypsy & canter</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Facilities ---------- */

const facilities = [
  { icon: <SmileIcon />, title: "Happy customers first", text: "500+ guests and counting. We plan every detail around you, from pick-up to the last photo." },
  { icon: <AwardIcon />, title: "Rajasthan-level rating", text: "Rated 4.9★ by travellers for honest pricing, expert naturalists and great sightings." },
  { icon: <SupportIcon />, title: "Available anytime", text: "Day or night, call or WhatsApp us. Real people answer and help you right away." },
  { icon: <HotelIcon />, title: "Food & stay", text: "Handpicked hotels, jungle resorts and authentic Rajasthani meals arranged for you." },
  { icon: <CarIcon />, title: "Luxury vehicles", text: "Clean, air-conditioned SUVs and sedans for transfers between Jaipur and the parks." },
  { icon: <DriverIcon />, title: "Chauffeur service", text: "Experienced, polite local chauffeurs who know every road, fort and dhaba in Rajasthan." },
];

export function Facilities() {
  return (
    <section className="section facilities topo-bg topo-bg--dark" id="facilities">
      <div className="geo-shapes" aria-hidden>
        <span className="geo-shape geo-shape--tri" />
        <span className="geo-shape geo-shape--ring" />
        <span className="geo-shape geo-shape--diamond" />
      </div>
      <div className="container">
        <SectionHead eyebrow="Why travel with us" title="We treat you like" accent="family"
          text="Everything you need for a stress-free wildlife holiday in Rajasthan, handled by one trusted team." />
        <div className="facility-grid">
          {facilities.map((f, i) => (
            <div key={f.title} className="facility" data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <div className="facility__top">
                <span className="facility__icon">{f.icon}</span>
                <span className="facility__num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Reviews ---------- */

// SAMPLE REVIEWS – replace with real guest reviews (e.g. copied from your
// Google / TripAdvisor profile) before going live.
const reviews = [
  { name: "Ananya & Rohit", from: "Mumbai", safari: "Jhalana Leopard Safari", text: "We saw a leopard within 20 minutes! The guide knew exactly where to look. Pick-up was on time and the whole thing felt premium.", rating: 5 },
  { name: "James Whitfield", from: "London, UK", safari: "Ranthambore Tiger Safari", text: "Two safaris, two tigers. The Wild Experts handled permits, hotel and the drive from Jaipur. Couldn't have asked for more.", rating: 5 },
  { name: "Meera Iyer", from: "Bengaluru", safari: "Elephant Village", text: "My kids are still talking about bathing the elephants. Very respectful, well-organised experience. Thank you!", rating: 5 },
  { name: "Karan Malhotra", from: "Delhi", safari: "Sariska Tiger Safari", text: "Perfect weekend plan. Luxury car, great chauffeur, lovely stay and a tiger on the evening drive. Highly recommend.", rating: 5 },
  { name: "Sophie Laurent", from: "Paris, France", safari: "Amagarh Leopard Safari", text: "Quiet, beautiful hills and a leopard on the rocks at sunset. They replied on WhatsApp in minutes every time.", rating: 5 },
  { name: "Vikram Singh", from: "Jaipur", safari: "Jhalana Leopard Safari", text: "Even as a local I learned so much. Honest pricing and genuinely passionate people. Booking again for Ranthambore.", rating: 4 },
];

export function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <SectionHead eyebrow="Guest stories" title="What people say" accent="about us"
          text="Real words from travellers who explored Rajasthan's wild side with us." />
        <div className="reviews__summary" data-reveal>
          <strong>4.9</strong>
          <div>
            <Stars value={5} />
            <span>Based on 500+ happy guests</span>
          </div>
        </div>
        <div data-reveal>
        <Slider label="Guest reviews">
          {reviews.map((r) => (
            <figure key={r.name} className="review">
              <QuoteIcon className="review__quote" />
              <Stars value={r.rating} />
              <blockquote>{r.text}</blockquote>
              <figcaption>
                <span className="review__avatar" aria-hidden>{r.name.charAt(0)}</span>
                <span>
                  <strong>{r.name}</strong>
                  <small>{r.from} · {r.safari}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </Slider>
        </div>
      </div>
    </section>
  );
}

/* ---------- Locations map ---------- */

export function Locations() {
  // Scroll-pinned: the outer <section> is tall, the inner panel sticks to the
  // screen and MapExplorer steps through one location per scroll step.
  return (
    <section className="locations-scroll" id="locations" style={{ "--steps": safaris.length } as React.CSSProperties}>
      <div className="locations">
        <div className="container locations__inner">
          <SectionHead eyebrow="Find us in the wild" title="Our safari" accent="locations"
            text="Scroll to explore each one. Three experiences are right in Jaipur; Ranthambore and Sariska are easy drives away." />
          <MapExplorer
            safaris={safaris.map(({ slug, name, short, animal, location, image, imageWide }) => ({ slug, name, short, animal, location, image, imageWide }))}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

export function Contact() {
  const cards = [
    { icon: "phone", title: "Call us", value: site.phone, href: site.phoneHref, cta: "Call now", cls: "contact-card--call" },
    { icon: "whatsapp", title: "WhatsApp", value: "Chat instantly", href: whatsappLink(), cta: "Open chat", cls: "contact-card--wa", external: true },
    { icon: "email", title: "Email us", value: site.email, href: `mailto:${site.email}`, cta: "Write to us", cls: "contact-card--mail" },
  ];
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHead eyebrow="Contact us" title="Let's plan your" accent="safari"
          text="Reach us the way you like. We usually reply within 10 minutes." />
        <div className="contact__cards">
          {cards.map((c, i) => (
            <a key={c.title} href={c.href} className={`contact-card ${c.cls}`} data-reveal style={{ transitionDelay: `${i * 90}ms` }}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="contact-card__icon">
                <span
                  className="contact-card__glyph"
                  aria-hidden
                  style={{ "--icon": `url(/images/icons/sm/${c.icon}.png)` } as React.CSSProperties}
                />
              </span>
              <h3>{c.title}</h3>
              <p>{c.value}</p>
              <span className="contact-card__cta">{c.cta} <ArrowIcon /></span>
            </a>
          ))}
        </div>
        <div data-reveal>
          <ContactForm safaris={safaris.map((s) => s.name)} />
        </div>
      </div>
    </section>
  );
}
