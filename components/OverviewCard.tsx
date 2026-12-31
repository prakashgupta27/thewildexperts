"use client";

import { useState } from "react";

type Props = {
  title: string;
  text: string;
};

export default function OverviewCard({ title, text }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`overview-card ${expanded ? "is-expanded" : ""}`}>
      <h2>{title}</h2>
      <p className="overview-card__text">{text}</p>
      <button
        type="button"
        className="overview-card__toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </div>
  );
}
