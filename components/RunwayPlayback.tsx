"use client";

import { useEffect } from "react";

// Pauses the runway scene's CSS animations while it is off screen, so the
// looping layers cost nothing when the visitor is reading another section.
export default function RunwayPlayback({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-paused", !entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);

  return null;
}