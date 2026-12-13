"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CompassIcon } from "./Icons";

type Props = { options: { slug: string; name: string }[] };

// Hero search bar: pick a safari and jump straight to its page.
export default function SafariFinder({ options }: Props) {
  const router = useRouter();
  const [slug, setSlug] = useState("");

  return (
    <form
      className="finder"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(slug ? `/safaris/${slug}` : "/safaris");
      }}
    >
      <CompassIcon className="finder__icon" />
      <label htmlFor="finder-select" className="sr-only">Choose a safari</label>
      <select id="finder-select" value={slug} onChange={(e) => setSlug(e.target.value)}>
        <option value="">Let&apos;s go! Choose your safari…</option>
        {options.map((o) => (
          <option key={o.slug} value={o.slug}>{o.name}</option>
        ))}
      </select>
      <button type="submit" className="btn btn--primary">Explore</button>
    </form>
  );
}
