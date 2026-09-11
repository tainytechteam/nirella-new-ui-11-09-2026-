import type { Metadata } from "next";
import Link from "next/link";
import styles from "./work.module.css";

const stats = [
  { icon: "▱", value: "100+", label: "Projects Completed" },
  { icon: "♧", value: "20+", label: "Industries Served" },
  { icon: "✺", value: "6+", label: "Years of Experience" },
  { icon: "☺", value: "98%", label: "Client Satisfaction" },
];

const filters = [
  "All",
  "Brand Identity",
  "Strategy & Consultancy",
  "Web & Digital",
  "All Services",
];

const projects = [
  {
    title: "VEROXA",
    category: "Brand Identity",
    detail: "Streetwear Brand Identity",
  },
  {
    title: "FROSTELLA",
    category: "Brand Identity",
    detail: "Ice Cream Brand Identity",
  },
  {
    title: "WEERAA",
    category: "Web & Digital",
    detail: "E-commerce Website",
  },
  {
    title: "HERLOC",
    category: "Brand Identity",
    detail: "Finance SaaS Branding",
  },
  {
    title: "STYLE ICON TOURISM",
    category: "Brand Identity",
    detail: "Tourism Brand Identity",
  },
  {
    title: "HERLOC DASHBOARD",
    category: "Web & Digital",
    detail: "SaaS Platform UI/UX",
  },
  {
    title: "TAINY FRAMES",
    category: "Brand Identity",
    detail: "Packaging & Brand Identity",
  },
  {
    title: "VEROXA WEBSITE",
    category: "Web & Digital",
    detail: "Landing Page Design",
  },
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
          <Link className={styles.textLink} href="/#contact">
            Start a Project <span>&rarr;</span>
          </Link>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroPlaceholder} aria-label="Work hero image placeholder" />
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

      <section className={styles.workList}>
        <div className={styles.filterTop}>
          <div>
            <p>Filter by Service</p>
            <div className={styles.filters} aria-label="Project filters">
              {filters.map((filter) => (
                <button
                  className={filter === "All" ? styles.activeFilter : undefined}
                  key={filter}
                  type="button"
                >
                  {filter}
                  {filter === "All Services" ? <span>⌄</span> : null}
                </button>
              ))}
            </div>
          </div>

          <button className={styles.industryFilter} type="button">
            Filter by Industry <span>&rarr;</span>
          </button>
        </div>

        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <article className={styles.projectCard} key={project.title}>
              <div
                className={styles.projectImage}
                aria-label={`${project.title} image placeholder`}
              />
              <div className={styles.projectInfo}>
                <div>
                  <p>{project.category}</p>
                  <h2>{project.title}</h2>
                  <span>{project.detail}</span>
                </div>
                <Link href="/#contact" aria-label={`Start a project like ${project.title}`}>
                  &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cta} id="contact">
        <h2>
          Have a project in mind?
          <br />
          Let&apos;s create something meaningful together.
        </h2>
        <Link href="/#contact">
          Book a Consultation <span>&rarr;</span>
        </Link>
      </section>
    </main>
  );
}
