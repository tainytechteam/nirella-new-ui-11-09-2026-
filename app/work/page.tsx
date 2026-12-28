import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectFilters from "./ProjectFilters";
import styles from "./work.module.css";

const stats = [
  { icon: "▱", value: "100+", label: "Projects Completed" },
  { icon: "♧", value: "20+", label: "Industries Served" },
  { icon: "✺", value: "6+", label: "Years of Experience" },
  { icon: "☺", value: "98%", label: "Client Satisfaction" },
];

export const metadata: Metadata = {
  title: "Work | Nirela Designs",
  description:
    "Explore selected Nirela Designs brand identity, strategy, and digital experience projects.",
};

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Our Work</p>
          <h1>
            Ideas. Systems.
            <br />
            <em>Impact.</em>
          </h1>
          <span className={styles.rule} aria-hidden="true" />
          <p>
            A selection of brand identity and digital projects where strategy,
            design and technology come together to create real business impact.
          </p>
          <Link className={styles.textLink} href="/consultation">
            Start a Project <span>&rarr;</span>
          </Link>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroArtwork}>
            <Image
              src="/images/work-hero.png"
              alt="Nirela Designs black and burgundy brand identity presentation"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          </div>
        </div>
      </section>

      <section className={styles.statsBar} aria-label="Nirela work statistics">
        <div className={styles.statsInner}>
          {stats.map((stat) => (
            <article className={styles.stat} key={stat.label}>
              <span className={styles.statIcon}>{stat.icon}</span>
              <div>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectFilters />

      <section className={styles.cta} id="contact">
        <h2>
          Have a project in mind?
          <br />
          Let&apos;s create something meaningful together.
        </h2>
        <Link href="/consultation">
          Book a Consultation <span>&rarr;</span>
        </Link>
      </section>
    </main>
  );
}
