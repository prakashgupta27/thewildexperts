"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useState } from "react";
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

// Location list over a full-screen photo. Clicking a location highlights it
// and crossfades the background to that safari's photo. Photos load only
// once a location is chosen or hovered, so the page stays light.
export default function MapExplorer({ safaris }: Props) {
  const n = safaris.length;
  const [index, setIndex] = useState(0);
  // photos requested so far (by index)
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));
  const current = safaris[index];

  const preload = (i: number) =>
    setLoaded((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));

  const goTo = (i: number) => {
    preload(i);
    setIndex(i);
  };

  return (
    <div className="explorer">
      {/* full-screen photo backdrop (positioned against the pinned panel) */}
      <div className="explorer__backdrop" aria-hidden>
        {safaris.map((s, i) =>
          loaded.has(i) ? (
            <div key={s.slug} className={`explorer__photo ${i === index ? "is-active" : ""}`}>
              <Backdrop image={s.image} imageWide={s.imageWide} />
            </div>
          ) : null,
        )}
        <div className="explorer__veil" />
        <span key={current.slug} className="explorer__watermark">{current.short}</span>
      </div>

      <div className="explorer__side">
        <div className="explorer__progress" aria-hidden>
          <span className="explorer__count"><b>{String(index + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
          <span className="explorer__bar"><i style={{ transform: `scaleX(${(index + 1) / n})` }} /></span>
        </div>
        <ul className="explorer__list" role="tablist" aria-label="Safari locations">
          {safaris.map((s, i) => (
            <li key={s.slug}>
              <button
                role="tab"
                aria-selected={i === index}
                className={i === index ? "is-active" : i < index ? "is-done" : ""}
                onClick={() => goTo(i)}
                onMouseEnter={() => preload(i)}
                onFocus={() => preload(i)}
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
