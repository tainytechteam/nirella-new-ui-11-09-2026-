import type { Metadata } from "next";
import Image from "next/image";
import styles from "./process.module.css";

export const metadata: Metadata = {
  title: "Our Process | Nirela Designs",
  description:
    "A structured process designed to understand your business deeply, define the right strategy and deliver systems that build strong, consistent brands.",
};

// ─── Data ──────────────────────────────────────────────────────────────────

const steps = [
  {
    number: "01",
    title: "Discover",
    body: "We learn about your business, audience, market, challenges and goals through in-depth discovery.",
    items: ["Questionnaires", "Research", "Competitor Analysis", "Initial Audit"],
    iconPath: "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
  },
  {
    number: "02",
    title: "Define",
    body: "We define the right direction with clear strategy, positioning and brand foundations.",
    items: ["Brand Strategy", "Positioning", "Audience Definition", "Project Roadmap"],
    iconPath: "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 4v4m0 4h.01M8.46 8.46a5 5 0 0 0 0 7.07m7.07 0a5 5 0 0 0 0-7.07",
  },
  {
    number: "03",
    title: "Design",
    body: "We create meaningful visual identities and experiences that communicate your brand with clarity.",
    items: ["Logo & Identity", "Visual Language", "Design Systems", "Concept Presentations"],
    iconPath: "M12 19l7-7 3 3-7 7-3-3zm5-11l-1.5-7.5L2 2l3.5 14.5L13 18l4-10z",
  },
  {
    number: "04",
    title: "Systemise",
    body: "We build complete brand systems and guidelines to ensure consistency across every touchpoint.",
    items: ["Brand Guidelines", "Components & Assets", "Templates & Systems", "Documentation"],
    iconPath: "M4 6h16M4 10h16M4 14h16M4 18h16",
  },
  {
    number: "05",
    title: "Implement",
    body: "We apply the brand system across required platforms and deliver the final collateral.",
    items: ["Applications", "Website / Digital", "Print & Collateral", "Handover"],
    iconPath: "M16 18l6-6-6-6M8 6L2 12l6 6",
  },
  {
    number: "06",
    title: "Support",
    body: "We stay with you to ensure your brand grows, adapts and maintains its impact over time.",
    items: ["Ongoing Support", "Optimisation", "Brand Evolution", "Consultation"],
    iconPath: "M22 12h-4l-3 9L9 3l-3 9H2",
  },
];

const methodology = [
  {
    title: "Business Focused",
    body: "Every decision is aligned to your business goals and audience needs.",
    iconPath: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm6 3a3 3 0 0 1 0 6m0-6a3 3 0 0 0 0 6",
  },
  {
    title: "Collaborative",
    body: "We work closely with you at every stage with clarity and transparency.",
    iconPath: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  },
  {
    title: "Detail Oriented",
    body: "We care about the small details that create big perception.",
    iconPath: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-9 3a9 9 0 1 0 18 0A9 9 0 0 0 3 12z",
  },
  {
    title: "Future Ready",
    body: "We build flexible systems that grow with your business.",
    iconPath: "M23 6L13.5 15.5l-5-5L1 18M17 6h6v6",
  },
];

const commitment = [
  {
    title: "Clear Strategy",
    iconPath: "M12 22c5.5-3.5 8-7 8-11V5l-8-3-8 3v6c0 4 2.5 7.5 8 11zM9 12l2 2 4-4",
  },
  {
    title: "Consistent Identity",
    iconPath: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
  {
    title: "Strong Presence",
    iconPath: "M2 3h20v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3zm8 18h4M12 17v4",
  },
  {
    title: "Business Impact",
    iconPath: "M18 20V10M12 20V4M6 20v-6",
  },
];

// ─── Component ──────────────────────────────────────────────────────────────

export default function ProcessPage() {
  return (
    <main className={styles.page}>

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Our Process</p>
          <h1>
            A structured process
            <br />
            that brings clarity
            <br />
            and <em>creates impact.</em>
          </h1>
          <div className={styles.heroDivider} aria-hidden="true" />
          <p>
            Our process is designed to understand your business deeply, define
            the right strategy and deliver systems that build strong, consistent
            brands.
          </p>
          <a className={styles.primaryButton} href="/consultation">
            Book a Consultation <span>&rarr;</span>
          </a>
        </div>

        <div className={styles.heroImageSlot}>
          <Image
            src="/images/process-hero.png"
            alt="Nirela Designs notebook, pen and coffee on a bright studio desk"
            fill
            priority
            sizes="(max-width: 1100px) 100vw, 58vw"
          />
        </div>
      </section>

      {/* ── 6-STEP PROCESS ──────────────────────────────────────────── */}
      <section className={styles.stepsSection}>
        <p className={styles.sectionEyebrow}>Our Process in 6 Steps</p>

        <div className={styles.stepsConnector} aria-hidden="true" />

        <div className={styles.stepsGrid}>
          {steps.map((step) => (
            <article className={styles.stepCard} key={step.number}>
              {/* Icon circle */}
              <div className={styles.stepIconWrap}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={step.iconPath} />
                </svg>
              </div>

              {/* Connector dot */}
              <div className={styles.stepDot} aria-hidden="true" />

              <span className={styles.stepNumber}>{step.number}</span>
              <h2 className={styles.stepTitle}>{step.title}</h2>
              <p className={styles.stepBody}>{step.body}</p>
              <ul className={styles.stepList}>
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ── METHODOLOGY ──────────────────────────────────────────────── */}
      <section className={styles.methodology}>
        <div className={styles.methodologyInner}>
          <div className={styles.methodologyCopy}>
            <p className={styles.eyebrowLight}>Our Methodology</p>
            <h2>
              Strategy first.
              <br />
              Design with purpose.
              <br />
              Systems for scale.
            </h2>
            <p>
              We combine strategic thinking, creative direction and structured
              systems to deliver brands that are not only beautiful, but built
              to perform.
            </p>
          </div>

          <div className={styles.methodologyGrid}>
            {methodology.map((item) => (
              <article className={styles.methodologyCard} key={item.title}>
                <div className={styles.methodologyIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.iconPath} />
                  </svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMITMENT ──────────────────────────────────────────────── */}
      <section className={styles.commitment}>
        <div className={styles.commitmentInner}>
          <div className={styles.commitmentBadge} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>

          <div className={styles.commitmentCopy}>
            <p className={styles.eyebrow}>Our Commitment</p>
            <h2>Your success is our standard.</h2>
            <p>We measure success by the impact our work creates for your business.</p>
          </div>

          <div className={styles.commitmentPillars}>
            {commitment.map((item) => (
              <div className={styles.pillar} key={item.title}>
                <div className={styles.pillarIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.iconPath} />
                  </svg>
                </div>
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className={styles.cta} id="contact">
        <h2>
          Ready to build a brand with clarity and impact?
          <br />
          Let&apos;s create something meaningful together.
        </h2>
        <a className={styles.ctaButton} href="/consultation">
          Book a Consultation <span>&rarr;</span>
        </a>
      </section>
    </main>
  );
}
