import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const brands = ["VEROXA", "FROSTELLA", "WEERAA", "HERLOC", "style icon"];

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Brand Identity & Visual Systems",
    body: "Logos, brand systems, guidelines and visual languages that build strong, consistent identities.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Web Design & Digital Experiences",
    body: "Modern, responsive websites designed for clarity, engagement and meaningful results.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="9" y1="9" x2="15" y2="9" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="11" y2="17" />
      </svg>
    ),
    title: "UI/UX Design & Product Design",
    body: "User-centred designs for web apps, dashboards and digital products.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Consultancy & Brand Strategy",
    body: "Clarity-first strategy sessions to position your brand and drive meaningful growth.",
  },
];

const approach = [
  "Strategic Thinking",
  "Creative Excellence",
  "Attention to Detail",
  "Results Driven",
];

const projects = [
  {
    title: "VEROXA",
    category: "Brand Identity",
    detail: "Fashion Brand",
    tone: "veroxa",
    image: "/images/Group_B/img1.png",
  },
  {
    title: "FROSTELLA",
    category: "Brand Identity",
    detail: "Ice Cream Brand",
    tone: "frostella",
    image: "/images/Group_B/img2.png",
  },
  {
    title: "HERLOC",
    category: "UI/UX Design",
    detail: "Finance SaaS Platform",
    image: "/images/Group_C/img2.png",
  },
  {
    title: "Style Icon Tourism",
    category: "Brand Identity",
    detail: "Tourism Brand",
    tone: "tourism",
    image: "/images/Group_B/img3.png",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Brand Identity &amp; Visual Consultancy</p>
          <h1>
            We Build Brands
            <br />
            That <em>Mean</em> Business.
          </h1>
          <p>
            Nirela Designs is a brand identity and visual consultancy that helps
            businesses create meaningful identities that look sharp, feel clear
            and grow with purpose.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="/consultation">
              Book a Consultation <span>&rarr;</span>
            </a>
            <a className={styles.textButton} href="#work">
              View Our Work <span>&rarr;</span>
            </a>
          </div>
        </div>

        <div className={styles.heroImage}>
          <Image
            src="/images/books.png"
            alt="Nirela Designs brand book and business card mockup"
            width={900}
            height={900}
            sizes="(max-width: 700px) 100vw, 52vw"
            priority
          />
        </div>
      </section>

      {/* ── TRUSTED BY ─────────────────────────────────────── */}
      <section className={styles.trusted}>
        <p>Trusted by ambitious brands</p>
        <div>
          {brands.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </div>
      </section>

      {/* ── DARK SERVICES ──────────────────────────────────── */}
      <section className={styles.darkServices}>
        <div className={styles.darkIntro}>
          <div>
            <p className={styles.darkEyebrow}>What We Do</p>
            <h2>
              Strategic Design.
              <br />
              Real Impact.
            </h2>
          </div>
          <p>
            From brand identity to digital experiences, we create visuals that
            connect, communicate and convert.
          </p>
          <Link href="/services">
            Explore All Services <span>&rarr;</span>
          </Link>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.title}>
              <div className={styles.serviceIconWrap}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <Link href="/services">
                Learn More <span>&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ── APPROACH ───────────────────────────────────────── */}
      <section className={styles.approach} id="about">
        <div className={styles.approachCopy}>
          <p className={styles.eyebrow}>Our Approach</p>
          <h2>
            We Combine
            <br />
            Strategy,
            <br />
            Design and
            <br />
            <em>Purpose.</em>
          </h2>
          <p>
            Good design is not just about looks — it is about direction. We take
            time to understand your business, audience and goals, then craft
            visuals that align and perform.
          </p>
          <ul>
            {approach.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className={styles.primaryButton} href="/process">
            Our Process <span>&rarr;</span>
          </Link>
        </div>

        <div className={styles.approachImage}>
          <Image
            src="/images/computernirella.png"
            alt="Nirela Designs computer mockup"
            width={900}
            height={900}
          />
        </div>
      </section>

      {/* ── FEATURED WORK ──────────────────────────────────── */}
      <section className={styles.work} id="work">
        <div className={styles.sectionTop}>
          <div>
            <p className={styles.eyebrow}>Featured Work</p>
            <h2>
              Designs That
              <br />
              <em>Speak</em> for Themselves.
            </h2>
          </div>
          <Link className={styles.textButton} href="/work">
            View All Projects <span>&rarr;</span>
          </Link>
        </div>

        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <article className={styles.projectCard} key={project.title}>
              <div
                className={`${styles.projectVisual} ${
                  project.tone ? styles[project.tone] : ""
                }`}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    width={520}
                    height={360}
                    sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw"
                  />
                ) : null}
                <strong>{project.title}</strong>
              </div>
              <div className={styles.projectMeta}>
                <div>
                  <p>{project.category}</p>
                  <span>{project.detail}</span>
                </div>
                <a href="/work" aria-label={`View ${project.title}`}>
                  &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className={styles.cta} id="contact">
        <h2>
          Ready to Build a
          <br />
          Stronger Brand?
        </h2>
        <p>
          Let&apos;s create a brand that not only looks great but drives real
          business growth.
        </p>
        <a href="/consultation">
          Book a Free Consultation <span>&rarr;</span>
        </a>
      </section>
    </main>
  );
}
