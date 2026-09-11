import Link from "next/link";
import styles from "./consultancy.module.css";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const pillars = [
  { title: "Direction", body: "We define where your brand is headed and why." },
  { title: "Positioning", body: "We clarify how you show up and why it matters." },
  { title: "Alignment", body: "We align your brand, message, and business goals." },
  { title: "Decision-Making", body: "We give you clarity to choose with confidence." },
];

const strategySteps = [
  {
    number: "1.",
    label: "BUSINESS",
    body: "Understand your goals, strengths, and competitive edge.",
  },
  {
    number: "2.",
    label: "MARKET",
    body: "Analyse the landscape, trends, and opportunities.",
  },
  {
    number: "3.",
    label: "AUDIENCE",
    body: "Define who you serve, their needs, and what drives them.",
  },
  {
    number: "4.",
    label: "BRAND DIRECTION",
    body: "Shape your narrative, values, and strategic position.",
    tags: ["Purpose", "Promise", "Personality", "Position"],
  },
];

const solves = [
  {
    number: "01",
    title: "Clearer Brand Decisions",
    body: "Make choices with confidence across messaging, design, and marketing.",
    featured: true,
  },
  {
    number: "02",
    title: "Stronger Positioning",
    body: "Stand out with a distinct position your audience remembers.",
  },
  {
    number: "03",
    title: "Reduced Inconsistency",
    body: "Align your brand touchpoints for a cohesive and credible presence.",
  },
  {
    number: "04",
    title: "Long-Term Direction",
    body: "Build a foundation that supports sustainable growth and future expansion.",
  },
];

const deliverables = [
  { number: "01", title: "Audit Summary", body: "A clear view of your current brand, market, and opportunities." },
  { number: "02", title: "Positioning Framework", body: "Your unique position, value proposition, and key differentiators." },
  { number: "03", title: "Messaging Direction", body: "Core messages and tone guidelines that connect with your audience." },
  { number: "04", title: "Visual Direction Notes", body: "High-level guidance for visual tone, style, and brand expression." },
  { number: "05", title: "Action Roadmap", body: "A prioritised plan of next steps to move forward with clarity and focus." },
];

const processSteps = [
  { number: "01", title: "Discover", body: "We learn about your business, goals, and current challenges." },
  { number: "02", title: "Diagnose", body: "We analyse your market, audience, and brand landscape." },
  { number: "03", title: "Define", body: "We craft your strategy: positioning, brand and direction." },
  { number: "04", title: "Recommend", body: "We present clear strategies and practical recommendations." },
  { number: "05", title: "Support", body: "We guide you through implementation and ongoing refinement." },
];

const bestFor = [
  { title: "Launching a New Brand", body: "Start with a strong foundation built on clarity and purpose." },
  { title: "Evolving an Existing Identity", body: "Refine your brand to reflect where you're going next." },
  { title: "Clarifying Your Market Position", body: "Differentiate and communicate with confidence." },
  { title: "Aligning Teams Before Execution", body: "Get everyone on the same page before design and build." },
];

const faqs = [
  "When should I choose this service?",
  "Does this service include design?",
  "Will this help with rebranding?",
  "How does strategy support long-term growth?",
];

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function ConsultancyPage() {
  return (
    <main className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Individual Service</p>
          <h1>
            Consultancy &amp; Brand{" "}
            <em>Strategy.</em>
          </h1>
          <p>
            We help you define your direction, position your brand with clarity,
            understand your audience, and make confident decisions —{" "}
            before you invest in execution.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryBtn} href="#contact">
              Book a Consultation <span>&rarr;</span>
            </a>
            <Link className={styles.ghostBtn} href="/services#process">
              See Our Approach <span>&rarr;</span>
            </Link>
          </div>
        </div>

        {/* ADD HERO IMAGE HERE
            Replace with: <Image src="/images/consultancy-hero.png" alt="Consultancy Hero" fill style={{ objectFit: "contain" }} priority />
        */}
        <div className={styles.heroImageSlot} aria-label="Hero image placeholder">
          <span>Add hero image here</span>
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

      {/* ── Signature Strategy ───────────────────────────────────────────── */}
      <section className={styles.strategySection}>
        <p className={styles.eyebrow}>Our Signature Strategy</p>
        <h2>Clarity Before Creativity.</h2>

        <div className={styles.strategyGrid}>
          {/* 4 dark strategy cards */}
          <div className={styles.strategyCards}>
            {strategySteps.map((step, i) => (
              <article className={styles.strategyCard} key={step.label}>
                <div className={styles.strategyCardTop}>
                  <span className={styles.strategyNum}>{step.number}</span>
                  <span className={styles.strategyLabel}>{step.label}</span>
                  {i < strategySteps.length - 1 && (
                    <span className={styles.strategyArrow}>&rarr;</span>
                  )}
                </div>

                {/* ADD STRATEGY IMAGE HERE
                    Replace with: <div className={styles.strategyImageSlot}><Image src="/images/strategy-{slug}.png" alt={step.label} fill style={{ objectFit: "cover" }} /></div>
                */}
                <div className={styles.strategyImageSlot} aria-label={`${step.label} placeholder`} />

                <p>{step.body}</p>
                {step.tags && (
                  <ul className={styles.tagList}>
                    {step.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {/* Positioning Statement card */}
          <article className={styles.positioningCard}>
            <p className={styles.positioningLabel}>POSITIONING STATEMENT</p>
            {/* ADD POSITIONING IMAGE HERE
                Replace with: <div className={styles.positioningImageSlot}><Image src="/images/positioning-statement.png" alt="Positioning Statement" fill style={{ objectFit: "cover" }} /></div>
            */}
            <div className={styles.positioningImageSlot} aria-label="Positioning statement image placeholder" />
            <p className={styles.positioningCaption}>
              A clear, compelling position that guides every decision and differentiates you in the market.
            </p>
            {/* Signature line placeholder */}
            <div className={styles.signatureLine} aria-label="Signature placeholder" />
          </article>
        </div>
      </section>

      {/* ── What Strategy Solves ─────────────────────────────────────────── */}
      <section className={styles.solvesSection}>
        <p className={styles.eyebrow}>What Strategy Solves</p>

        <div className={styles.solvesGrid}>
          {solves.map((s) => (
            <article
              className={`${styles.solveCard} ${s.featured ? styles.solveCardFeatured : ""}`}
              key={s.title}
            >
              <h4>{s.title}</h4>
              <p>{s.body}</p>
              <span className={styles.solveNum}>{s.number}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ── What You Leave With ──────────────────────────────────────────── */}
      <section className={styles.deliverablesSection}>
        <p className={styles.eyebrow}>What You Leave With</p>

        <div className={styles.deliverablesGrid}>
          {deliverables.map((d) => (
            <article className={styles.deliverable} key={d.title}>
              <small>{d.number}</small>
              <h4>{d.title}</h4>
              <p>{d.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────── */}
      <section className={styles.processSection}>
        <p className={styles.eyebrow}>A Structured Consulting Process</p>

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

      {/* ── Best For ─────────────────────────────────────────────────────── */}
      <section className={styles.bestForSection}>
        <p className={styles.eyebrow}>Best For Ambitious Businesses</p>

        <div className={styles.bestForGrid}>
          {bestFor.map((b) => (
            <article className={styles.bestForCard} key={b.title}>
              <h4>{b.title}</h4>
              <p>{b.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── FAQ + Image ──────────────────────────────────────────────────── */}
      <section className={styles.faqSection}>
        <div className={styles.faqContent}>
          <p className={styles.eyebrow}>Frequently Asked Questions</p>
          <ul className={styles.faqList}>
            {faqs.map((q) => (
              <li key={q} className={styles.faqItem}>
                <span>{q}</span>
                <span className={styles.faqIcon}>&#8964;</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ADD FAQ SIDE IMAGE HERE
            Replace with: <div className={styles.faqImageSlot}><Image src="/images/consultancy-faq.png" alt="Strategy book" fill style={{ objectFit: "cover" }} /></div>
        */}
        <div className={styles.faqImageSlot} aria-label="FAQ side image placeholder">
          <div className={styles.faqImageInner}>
            <span>Clarity.</span>
            <span>Strategy</span>
            <span>Leads.</span>
            <span>Design</span>
            <span>Follows.</span>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className={styles.cta} id="contact">
        <div>
          <h2>
            Need Clearer
            <br />
            Brand Direction?
          </h2>
        </div>
        <p>
          Let&apos;s build the right strategy
          <br />
          before the next step forward.
        </p>
        <a href="mailto:hello@nireladesigns.com" className={styles.ctaBtn}>
          Book a Consultation <span>&rarr;</span>
        </a>
      </section>

    </main>
  );
}
