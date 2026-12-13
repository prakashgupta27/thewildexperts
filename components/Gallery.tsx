"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowIcon, CloseIcon } from "./Icons";

type Props = { images: { src: string; alt: string }[] };

// Bento-style photo grid with a full-screen lightbox (keyboard friendly).
export default function Gallery({ images }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  return (
    <>
      <div className="gallery">
        {images.map((img, i) => (
          <button key={i} className={`gallery__item gallery__item--${i}`} onClick={() => setOpen(i)} aria-label={`Open photo: ${img.alt}`}>
            <Image src={img.src} alt={img.alt} fill sizes={i === 0 ? "(max-width: 800px) 100vw, 640px" : "(max-width: 800px) 50vw, 320px"} priority={i === 0} />
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="Close"><CloseIcon /></button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><ArrowIcon /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={images[open].src} alt={images[open].alt} width={1256} height={920} sizes="90vw" />
            <figcaption>{images[open].alt} · {open + 1}/{images.length}</figcaption>
          </figure>
          <button className="lightbox__nav" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><ArrowIcon /></button>
        </div>
      )}
    </>
  );
}
