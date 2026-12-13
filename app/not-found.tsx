import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero topo-bg not-found">
      <div className="container section-head section-head--center">
        <span className="eyebrow eyebrow--hot">404</span>
        <h1>Lost in the <em>wild?</em></h1>
        <p>This trail doesn&apos;t lead anywhere. Let&apos;s get you back on track.</p>
        <div className="center-cta">
          <Link href="/" className="btn btn--primary">Back to home</Link>
          <Link href="/safaris" className="btn btn--ghost">See safaris</Link>
        </div>
      </div>
    </section>
  );
}
