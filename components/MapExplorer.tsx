"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Safari } from "@/lib/safaris";
import { ArrowIcon, PinIcon } from "./Icons";

type Props = { safaris: Pick<Safari, "slug" | "name" | "short" | "animal" | "location" | "image" | "imageWide">[] };

// Desktop gets the landscape photo, smaller screens the portrait one.
const DESKTOP = "(min-width: 1024px)";

// <picture> with art direction: the browser downloads only the photo that
// matches the screen, each resized and converted by next/image.
function Backdrop({ image, imageWide }: { image: string; imageWide: string }) {
  const common = { alt: "", fill: true, sizes: "100vw" };
  const { props: { srcSet: wide } } = getImageProps({ ...common, src: imageWide });
  const { props: img } = getImageProps({ ...common, src: image });
  return (
    <picture>
      <source media={DESKTOP} srcSet={wide} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes from img props (decorative) */}
      <img {...img} />
    </picture>
  );
}

// Location list. Picking a location highlights it and crossfades the whole section's background to that
// safari's photo. Photos load only once a location is chosen or hovered,
// so the page stays light.
// Location list over a full-screen photo. The section is pinned while you
// scroll: each scroll step moves to the next location and crossfades the
// background; after the last one the page carries on. Clicking a location
// scrolls to its step. Photos load just before they are needed.
export default function MapExplorer({ safaris }: Props) {
  const n = safaris.length;
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  // how far photos have been requested (current one plus the next)
  const [loadedUpTo, setLoadedUpTo] = useState(1);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = safaris[index];

  // the tall scroll track this explorer lives in
  const track = () => rootRef.current?.closest<HTMLElement>(".locations-scroll") ?? null;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = track();
      if (!el) return;
      const distance = el.offsetHeight - window.innerHeight;
      const p = distance > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / distance)) : 0;
      const i = Math.min(n - 1, Math.floor(p * n));
      setProgress(p);
      setIndex(i);
      setLoadedUpTo((l) => Math.max(l, Math.min(n - 1, i + 1)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [n]);

  // jump to the middle of a location's scroll step
  const goTo = (i: number) => {
    const el = track();
    if (!el) return;
    setLoadedUpTo((l) => Math.max(l, i));
    const distance = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / n) * distance;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="explorer" ref={rootRef}>
      {/* full-screen photo backdrop (positioned against the pinned panel) */}
      <div className="explorer__backdrop" aria-hidden>
        {safaris.map((s, i) =>
          i <= loadedUpTo ? (
            <div key={s.slug} className={`explorer__photo ${i === index ? "is-active" : ""}`}>
              <Backdrop image={s.image} imageWide={s.imageWide} />
            </div>
          ) : null,
        )}
        <div className="explorer__veil" />
        <span
          key={current.slug}
          className="explorer__watermark"
          style={{ "--wm-chars": current.short.length } as React.CSSProperties}
        >
          {current.short}
        </span>
      </div>

      <div className="explorer__side">
        <div className="explorer__progress" aria-hidden>
          <span className="explorer__count"><b>{String(index + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
          <span className="explorer__bar"><i style={{ transform: `scaleX(${progress})` }} /></span>
        </div>
        <ul className="explorer__list" role="tablist" aria-label="Safari locations">
          {safaris.map((s, i) => (
            <li key={s.slug}>
              <button
                role="tab"
                aria-selected={i === index}
                className={i === index ? "is-active" : i < index ? "is-done" : ""}
                onClick={() => goTo(i)}
              >
                <span className="explorer__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="explorer__info">
                  <strong>{s.name}</strong>
                  <small><PinIcon /> {s.location}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <Link href={`/safaris/${current.slug}`} className="explorer__cta">
          View {current.short} safari <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}
