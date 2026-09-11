import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const brands = ["VEROXA", "FROSTELLA", "WEERAA", "HERLOC", "style icon"];

const services = [
  {
    icon: "01",
    title: "Brand Identity & Visual Systems",
    body: "Logos, brand systems, guidelines and visual languages that build strong, consistent identities.",
  },
  {
    icon: "02",
    title: "Web Design & Digital Experiences",
    body: "Modern, responsive websites designed for clarity, engagement and meaningful results.",
  },
  {
    icon: "03",
    title: "UI/UX Design & Product Design",
    body: "User-centred designs for web apps, dashboards and digital products.",
  },
  {
    icon: "04",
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
  },
  {
    title: "FROSTELLA",
    category: "Brand Identity",
    detail: "Ice Cream Brand",
    tone: "frostella",
  },
  {
    title: "HERLOC",
    category: "UI/UX Design",
    detail: "Finance SaaS Platform",
    image: "/images/computernirella.png",
  },
  {
    title: "Style Icon Tourism",
    category: "Brand Identity",
    detail: "Tourism Brand",
    tone: "tourism",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Brand Identity & Visual Consultancy</p>
          <h1>
            We Build Brands
            <br />
            That <em>Mean</em>
            <br />
            Business.
          </h1>
          <p>
            Nirela Designs is a brand identity and visual consultancy that helps
            businesses create meaningful identities that look sharp, feel clear
            and grow with purpose.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#contact">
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
            priority
          />
        </div>
      </section>

      <section className={styles.trusted}>
        <p>Trusted by ambitious brands</p>
        <div>
          {brands.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </div>
      </section>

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
              <span>{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <Link href="/services">
                Learn More <span>&rarr;</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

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
          <a className={styles.primaryButton} href="#process">
            Our Process <span>&rarr;</span>
          </a>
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
          <a className={styles.textButton} href="#work">
            View All Projects <span>&rarr;</span>
          </a>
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
                  />
                ) : null}
                <strong>{project.title}</strong>
              </div>
              <div className={styles.projectMeta}>
                <div>
                  <p>{project.category}</p>
                  <span>{project.detail}</span>
                </div>
                <a href="#contact" aria-label={`View ${project.title}`}>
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
        <a href="mailto:hello@nireladesigns.com">
          Book a Free Consultation <span>&rarr;</span>
        </a>
      </section>
    </main>
  );
}
