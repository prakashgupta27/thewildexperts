"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowIcon } from "./Icons";

type Props = {
  children: ReactNode;
  label: string;
  interval?: number; // autoplay delay in ms
};

// Lightweight carousel built on native CSS scroll-snap: swipe on touch,
// arrows + dots on desktop, gentle autoplay that pauses on hover/focus and
// when the tab is hidden, and respects "reduce motion". All slides are in the
// server HTML, so search engines still read every review.
export default function Slider({ children, label, interval = 5000 }: Props) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [pages, setPages] = useState(slides.length);
  const [paused, setPaused] = useState(false);

  const metrics = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    return { track, step, perView, last: Math.max(0, slides.length - perView) };
  }, [slides.length]);

  const goTo = useCallback(
    (i: number) => {
      const m = metrics();
      if (!m) return;
      const target = i > m.last ? 0 : i < 0 ? m.last : i;
      m.track.scrollTo({ left: target * m.step, behavior: "smooth" });
    },
    [metrics],
  );

  // keep index + page count in sync with scroll position and screen size
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () => {
      const m = metrics();
      if (!m) return;
      setPages(m.last + 1);
      setIndex(Math.min(m.last, Math.round(track.scrollLeft / m.step)));
    };
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [metrics]);

  // autoplay
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) goTo(index + 1);
    }, interval);
    return () => window.clearInterval(id);
  }, [paused, index, interval, goTo]);

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul ref={trackRef} className="slider__track">
        {slides.map((slide, i) => (
          <li key={i} className="slider__slide" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            {slide}
          </li>
        ))}
      </ul>

      <div className="slider__controls">
        <button className="slider__arrow slider__arrow--prev" onClick={() => goTo(index - 1)} aria-label="Previous review">
          <ArrowIcon />
        </button>
        <div className="slider__dots" role="tablist" aria-label="Choose review">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to review ${i + 1}`}
              className={i === index ? "is-active" : ""}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button className="slider__arrow" onClick={() => goTo(index + 1)} aria-label="Next review">
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
