import Image from "next/image";
import Link from "next/link";
import styles from "./web-design.module.css";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const pillars = [
  { title: "Clarity", body: "Smart messaging and purpose-led design." },
  { title: "Usability", body: "Smooth experiences that feel effortless." },
  { title: "Responsiveness", body: "Optimised for every screen and device." },
  { title: "Performance", body: "Fast, reliable sites built for results." },
];

const journey = [
  { number: "01", title: "Attract", body: "A strong first impression that captures attention.", image: "/images/Group_B/img1.png" },
  { number: "02", title: "Guide", body: "Intuitive paths that help users find what they need.", image: "/images/Group_B/img2.png" },
  { number: "03", title: "Build Trust", body: "Credibility through design, content and consistency.", image: "/images/Group_B/img3.png" },
  { number: "04", title: "Convert", body: "Clear calls-to-action that drive meaningful results.", image: "/images/Group_B/img4.png" },
];

const covers = [
  { title: "Website Strategy & Structure", body: "Clear structure and page relationships.", image: "/images/Group_C/img1.png" },
  { title: "UX / UI Design", body: "Clean, intuitive interfaces designed around user behaviour.", image: "/images/Group_C/img2.png" },
  { title: "Responsive Systems", body: "Seamless experiences across all devices and breakpoints.", image: "/images/Group_C/img3.png" },
  { title: "CMS & Custom Development", body: "Scalable, secure builds using modern technologies.", image: "/images/Group_C/img4.png" },
  { title: "Performance Foundations", body: "Optimised for speed, SEO and long-term reliability.", image: "/images/Group_C/img5.png" },
];

const benefits = [
  { icon: "✦", title: "Stronger First Impressions", body: "Make your brand memorable from the first click." },
  { icon: "→", title: "Better User Journeys", body: "Guide visitors smoothly to the right actions." },
  { icon: "◆", title: "Higher Trust", body: "Professional design builds credibility and confidence." },
  { icon: "◎", title: "Conversion-Focused Performance", body: "Designed to turn interest into measurable results." },
];

const processSteps = [
  { number: "01", title: "Discover", body: "Understand your goals, audience and market." },
  { number: "02", title: "Structure", body: "Define sitemap and information hierarchy." },
  { number: "03", title: "Wireframe", body: "Map layouts and user flow for clarity." },
  { number: "04", title: "Design", body: "Craft the visual system and interface." },
  { number: "05", title: "Build", body: "Develop with clean code, CMS and integrations." },
  { number: "06", title: "Launch & Support", body: "Test, launch and provide ongoing support." },
];

const keyOutputs = [
  { icon: "⊞", title: "Sitemap", body: "Clear structure and page relationships." },
  { icon: "▤", title: "Wireframes", body: "Layout blueprints for every key page." },
  { icon: "◧", title: "UI System", body: "Consistent components, styles and guidelines." },
  { icon: "⊡", title: "Responsive Screens", body: "Designs optimised for all major devices." },
  { icon: "{}", title: "Developer-Ready Assets", body: "Clean files and specs for smooth development." },
];

const faqs = [
  "Do you handle both design and development?",
  "Is the website custom-coded?",
  "Is this suitable for landing pages and full websites?",
  "Does the service include responsive/mobile design?",
];

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function WebDesignPage() {
  return (
    <main className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Individual Service</p>
          <h1>
            Web Design &amp; Digital
            <br />
            Experiences
          </h1>
          <p>
            We design and build clear, responsive websites that align with your
            brand strategy and turn visitors into loyal customers.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryBtn} href="/consultation">
              Book a Consultation <span>&rarr;</span>
            </a>
            <Link className={styles.ghostBtn} href="/services#process">
              View Process <span>&rarr;</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroImageSlot}>
          <Image
            src="/images/webdesign1.png"
            alt="Web Design & Digital Experiences"
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
            priority
          />
        </div>
      </section>

      {/* ── Pillars ──────────────────────────────────────────────────────── */}
      <section className={styles.pillars} aria-label="Service pillars">
        {pillars.map((p) => (
          <article className={styles.pillar} key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </section>

      {/* ── Performance Journey ──────────────────────────────────────────── */}
      <section className={styles.journeySection}>
        <p className={styles.eyebrow}>How Digital Experiences Perform</p>

        <div className={styles.journeySteps}>
          {journey.map((step, i) => (
            <article className={styles.journeyStep} key={step.title}>
              <small>{step.number}</small>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {i < journey.length - 1 && (
                <span className={styles.arrow}>&rarr;</span>
              )}
            </article>
          ))}
        </div>

        <div className={styles.journeyImageRow}>
          {journey.map((step) => (
            <div className={styles.journeyImageSlot} key={step.title}>
              <Image
                src={step.image}
                alt={step.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 220px"
                style={{ objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── What This Service Covers ─────────────────────────────────────── */}
      <section className={styles.coversSection}>
        <p className={styles.eyebrow}>What This Service Covers</p>

        <div className={styles.coversGrid}>
          {covers.map((c) => (
            <article className={styles.coverCard} key={c.title}>
              <div className={styles.coverImageSlot}>
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  style={{ objectFit: "contain" }}
                />
              </div>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Benefits ─────────────────────────────────────────────────────── */}
      <section className={styles.benefitsSection}>
        <p className={styles.eyebrow}>What Good Digital Experiences Deliver</p>

        <div className={styles.benefitsGrid}>
          {benefits.map((b) => (
            <article className={styles.benefit} key={b.title}>
              <span className={styles.benefitIcon}>{b.icon}</span>
              <div>
                <h4>{b.title}</h4>
                <p>{b.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────── */}
      <section className={styles.processSection}>
        <p className={styles.eyebrow}>From Strategy to Launch</p>

        <div className={styles.processSteps}>
          {processSteps.map((step, i) => (
            <article className={styles.processStep} key={step.title}>
              <div className={styles.processTop}>
                <span className={styles.processNum}>{step.number}</span>
                {i < processSteps.length - 1 && (
                  <span className={styles.processArrow}>&rarr;</span>
                )}
              </div>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Key Outputs + FAQ ────────────────────────────────────────────── */}
      <section className={styles.bottomSection}>

        <div className={styles.outputs}>
          <p className={styles.eyebrow}>Key Outputs</p>
          <div className={styles.outputsGrid}>
            {keyOutputs.map((o) => (
              <article className={styles.output} key={o.title}>
                <span className={styles.outputIcon}>{o.icon}</span>
                <h4>{o.title}</h4>
                <p>{o.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.faq}>
          <p className={styles.eyebrow}>Frequently Asked Questions</p>
          <ul className={styles.faqList}>
            {faqs.map((q) => (
              <li key={q} className={styles.faqItem}>
                <span>{q}</span>
                <span className={styles.faqPlus}>+</span>
              </li>
            ))}
          </ul>
        </div>

      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className={styles.cta} id="contact">
        <div>
          <h2>
            Ready to Build a Better
            <br />
            Digital Experience?
          </h2>
        </div>
        <p>
          Let&apos;s create a website that reflects your brand,
          <br />
          connects with your audience and drives results.
        </p>
        <a href="/consultation" className={styles.ctaBtn}>
          Book a Consultation <span>&rarr;</span>
        </a>
      </section>

    </main>
  );
}
