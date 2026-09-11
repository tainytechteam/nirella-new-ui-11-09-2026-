import Link from "next/link";
import styles from "./brand-identity.module.css";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const pillars = [
  { title: "Clarity", body: "Clear messaging that communicates with purpose." },
  { title: "Consistency", body: "Unified systems that keep your brand aligned." },
  { title: "Recognition", body: "Distinctive identities that stand out and click." },
  { title: "Scalability", body: "Flexible systems built to grow with your business." },
];

const approachSteps = [
  { number: "01", title: "Discovery", body: "We learn, research, and understand your brand." },
  { number: "02", title: "Logo Architecture", body: "We design a flexible logo system with purpose." },
  { number: "03", title: "Colour & Type", body: "We define the core palette and typography." },
  { number: "04", title: "Visual Language", body: "We create the patterns, imagery, and tone." },
  { number: "05", title: "Applications", body: "We apply the system across key brand touchpoints." },
  { number: "06", title: "Guidelines", body: "We document everything for clarity and consistency." },
];

const components = [
  {
    number: "01",
    title: "Logo Architecture",
    body: "Primary, secondary and icon lockups designed for versatility.",
  },
  {
    number: "02",
    title: "Colour & Typography",
    body: "A consistent palette and type system that speaks clearly.",
  },
  {
    number: "03",
    title: "Visual Language",
    body: "Shapes, patterns, imagery, and tone that bring the brand to life.",
  },
  {
    number: "04",
    title: "Brand Applications",
    body: "Templates and layouts that ensure consistency across every touchpoint.",
  },
];

const deliverables = [
  { icon: "◎", title: "Logo Suite", body: "Primary, secondary and icon lockups." },
  { icon: "◈", title: "Colour Palette", body: "Core and extended brand colours." },
  { icon: "Aa", title: "Type Hierarchy", body: "Typography system for clear communication." },
  { icon: "⊡", title: "Application Mockups", body: "Branded examples across key touchpoints." },
  { icon: "▤", title: "Brand Guidelines", body: "A complete guide to using your brand." },
];

const processSteps = [
  { number: "01", title: "Discover", body: "We learn about your business, audience, and market." },
  { number: "02", title: "Define Direction", body: "We craft the visual positioning and brand foundations." },
  { number: "03", title: "Design Identity", body: "We craft the visual identity with intention and clarity." },
  { number: "04", title: "Build the System", body: "We expand the identity into a complete visual system." },
  { number: "05", title: "Deliver & Support", body: "We handover everything you need and support you as you grow." },
];

const faqs = [
  "Who is this service for?",
  "Can you refine an existing brand?",
  "Are brand guidelines included?",
  "How does this work across different platforms?",
];

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function BrandIdentityPage() {
  return (
    <main className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Individual Service</p>
          <h1>
            Brand Identity &amp; Visual
            <br />
            Systems.
          </h1>
          <p>
            We create clear identities and connected brand systems that build
            trust, improve recognition, and keep your message consistent
            everywhere.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryBtn} href="#contact">
              Book a Consultation <span>&rarr;</span>
            </a>
            <Link className={styles.ghostBtn} href="/services#process">
              View Process <span>&rarr;</span>
            </Link>
          </div>
        </div>

        {/* ADD HERO IMAGE HERE
            Replace with: <Image src="/images/brand-identity-hero.png" alt="Brand Identity Hero" fill style={{ objectFit: "contain" }} priority />
        */}
        <div className={styles.heroImageSlot} aria-label="Hero image placeholder">
          <span>Add hero image here</span>
        </div>
      </section>

      {/* ── Pillars ──────────────────────────────────────────────────────── */}
      <section className={styles.pillars} aria-label="Service pillars">
        {pillars.map((p) => (
          <article className={styles.pillar} key={p.title}>
            <span className={styles.pillarDash}>—</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          </article>
        ))}
      </section>

      {/* ── Our Approach ─────────────────────────────────────────────────── */}
      <section className={styles.approachSection}>
        <p className={styles.eyebrow}>Our Approach</p>
        <h2>
          How the System
          <br />
          Comes Together.
        </h2>

        <div className={styles.approachLayout}>
          {/* Left: steps list */}
          <div className={styles.approachSteps}>
            {approachSteps.map((step, i) => (
              <article className={styles.approachStep} key={step.title}>
                <div className={styles.approachStepLine}>
                  <span className={styles.approachDot} />
                  {i < approachSteps.length - 1 && <span className={styles.approachConnector} />}
                </div>
                <div className={styles.approachStepBody}>
                  <div className={styles.approachStepHeader}>
                    <span className={styles.approachNum}>{step.number}</span>
                    <h4>{step.title}</h4>
                  </div>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Center: brand mark image placeholder */}
          {/* ADD APPROACH CENTER IMAGE HERE
              Replace with: <div className={styles.approachCenter}><Image src="/images/brand-mark-circle.png" alt="Nirela brand mark" fill style={{ objectFit: "contain" }} /></div>
          */}
          <div className={styles.approachCenter} aria-label="Brand mark placeholder">
            <span className={styles.approachCenterMark}>ND</span>
          </div>
        </div>
      </section>

      {/* ── Core System Components ───────────────────────────────────────── */}
      <section className={styles.componentsSection}>
        <p className={styles.eyebrow}>Core System Components</p>
        <h2>Built with Purpose.</h2>

        <div className={styles.componentsGrid}>
          {components.map((c) => (
            <article className={styles.componentCard} key={c.title}>
              {/* ADD COMPONENT IMAGE HERE
                  Replace with: <Image src="/images/component-{slug}.png" alt={c.title} fill style={{ objectFit: "cover" }} />
              */}
              <div className={styles.componentImageSlot} aria-label={`${c.title} image placeholder`} />
              <small>{c.number}</small>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── What You Receive ─────────────────────────────────────────────── */}
      <section className={styles.deliverablesSection}>
        <p className={styles.eyebrow}>What You Receive</p>
        <h2>Everything You Need.</h2>

        <div className={styles.deliverablesGrid}>
          {deliverables.map((d) => (
            <article className={styles.deliverable} key={d.title}>
              <span className={styles.deliverableIcon}>{d.icon}</span>
              <h4>{d.title}</h4>
              <p>{d.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────── */}
      <section className={styles.processSection}>
        <p className={styles.eyebrow}>A Proven Process</p>
        <h2>Strategic by Design.</h2>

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

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className={styles.faqSection}>
        <p className={styles.eyebrow}>Common Questions</p>
        <h2>Quick Answers.</h2>

        <ul className={styles.faqList}>
          {faqs.map((q) => (
            <li key={q} className={styles.faqItem}>
              <span>{q}</span>
              <span className={styles.faqPlus}>+</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className={styles.cta} id="contact">
        <div>
          <h2>
            Ready to Build a
            <br />
            Stronger Brand Identity?
          </h2>
        </div>
        <p>
          Let&apos;s create an identity and system that drives clarity,
          <br />
          connection, and long-term growth.
        </p>
        <a href="mailto:hello@nireladesigns.com" className={styles.ctaBtn}>
          Book a Consultation <span>&rarr;</span>
        </a>
      </section>

    </main>
  );
}
