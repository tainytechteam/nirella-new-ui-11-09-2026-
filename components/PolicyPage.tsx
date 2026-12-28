import Link from "next/link";
import styles from "./PolicyPage.module.css";

export type PolicySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type PolicyPageProps = {
  title: string;
  crumb: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
  columns?: boolean;
};

export default function PolicyPage({ title, crumb, updated, intro, sections, columns = false }: PolicyPageProps) {
  return (
    <main className={styles.page}>
      <div className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span>{crumb}</div>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Nirela Designs</p>
        <h1>{title}</h1>
        <p className={styles.updated}>Last updated: {updated}</p>
        <p className={styles.intro}>{intro}</p>
      </header>
      <article className={`${styles.sections} ${columns ? styles.columns : ""}`}>
        {sections.map((section, index) => (
          <section className={styles.section} key={section.title}>
            <span className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </div>
          </section>
        ))}
      </article>
      <aside className={styles.help}>
        <div><span className={styles.helpIcon} aria-hidden="true">✉</span><div><h2>Have a question?</h2><p>We’re here to help. Get in touch and we’ll get back to you.</p></div></div>
        <Link href="/contact">Contact Us <span aria-hidden="true">→</span></Link>
      </aside>
    </main>
  );
}
