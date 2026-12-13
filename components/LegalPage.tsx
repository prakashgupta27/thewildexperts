import { SectionHead } from "./Sections";
import { site } from "@/lib/site";

export type LegalSection = { title: string; text: string };

// Shared layout for the short legal pages (Terms, Privacy).
export default function LegalPage({ eyebrow, title, accent, intro, updated, sections }: {
  eyebrow: string; title: string; accent: string; intro: string; updated: string; sections: LegalSection[];
}) {
  return (
    <>
      <section className="page-hero topo-bg">
        <div className="container">
          <SectionHead eyebrow={eyebrow} title={title} accent={accent} text={intro} />
        </div>
      </section>
      <section className="section section--tight">
        <div className="container legal">
          <p className="legal__updated">Last updated: {updated}</p>
          {sections.map((s, i) => (
            <div key={s.title} className="legal__item">
              <h2><span>{String(i + 1).padStart(2, "0")}</span>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          ))}
          <p className="legal__contact">
            Questions? Write to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
