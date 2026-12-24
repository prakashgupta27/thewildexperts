import Image from "next/image";
import Link from "next/link";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { safaris } from "@/lib/safaris";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="footer">
      {/* Decorative background photo, served by next/image as WebP/AVIF and
          lazy-loaded (the footer is never in the first screen). */}
      <div className="footer__bg" aria-hidden>
        <Image src="/images/footer-bg-image.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link href="/" className="nav__brand nav__brand--light">
            <Image src={site.logo} alt={`${site.name} logo`} width={160} height={90} />
            <span>
              <strong>THE WILD</strong>
              <em>EXPERT</em>
            </span>
          </Link>
          <p>{site.tagline}. Leopard, tiger, elephant and animals experiences across Rajasthan, planned end to end by locals who live and breathe the wild.</p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
            <li><Link href="/#contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3>Safaris</h3>
          <ul>
            {safaris.map((s) => (
              <li key={s.slug}><Link href={`/safaris/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Get in touch</h3>
          <ul className="footer__contact">
            <li><PhoneIcon /><a href={site.phoneHref}>{site.phone}</a></li>
            <li><WhatsAppIcon /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><MailIcon /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><PinIcon /><span>{site.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© <Year /> {site.name}. All rights reserved.</p>
        {/* <nav className="footer__legal" aria-label="Legal">
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
        </nav> */}
      </div>
    </footer>
  );
}
