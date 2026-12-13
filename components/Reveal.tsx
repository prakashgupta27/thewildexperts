"use client";

import { useEffect } from "react";

// Fades elements marked with data-reveal into view as the user scrolls.
// Tiny and dependency-free so it doesn't slow the page down.
//
// Content can arrive after mount (client navigation, Suspense streaming), so a
// MutationObserver picks up any [data-reveal] element added later. Elements
// already on screen are revealed immediately so text never stays hidden.
export default function Reveal() {
  useEffect(() => {
    const show = (el: Element) => el.classList.add("is-visible");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const track = (el: Element) => {
      if (el.classList.contains("is-visible")) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) show(el);
      else io.observe(el);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.matches("[data-reveal]")) track(root);
      root.querySelectorAll("[data-reveal]").forEach(track);
    };

    scan(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((n) => {
          if (n instanceof Element) scan(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
