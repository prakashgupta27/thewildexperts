"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so it closes itself
  // automatically when the route changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <div className="container nav__inner">
        <Link href="/" className="nav__brand" aria-label={`${site.name} home`}>
          <Image src={site.logo} alt={`${site.name} logo`} width={76} height={76} priority />
          <span>
            <strong>THE WILD</strong>
            <em>EXPERTS</em>
          </span>
        </Link>

        <nav aria-label="Main" className="nav__links">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? "is-active" : ""}>
              {l.label}
            </Link>
          ))}
          <Link href="/#contact" className="nav__contact-mobile">Contact Us</Link>
        </nav>

        <div className="nav__actions">
          <ThemeToggle />
          <Link href="/#contact" className="btn btn--ghost nav__contact">Contact</Link>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary nav__book"
            aria-label="Book Now on WhatsApp"
          >
            <WhatsAppIcon className="btn__icon" />
            <span className="nav__book-text">Book Now</span>
          </a>
          <button
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
