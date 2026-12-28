import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const problems = [
  "Disconnected visuals",
  "Inconsistent communication",
  "Weak brand perception",
  "Missed growth opportunities",
];

const purposes = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="12" x2="15" y2="15" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
    title: "Strategy First",
    body: "Every decision is backed by research, insight and a deep understanding of your business.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    title: "Systems Thinking",
    body: "We design connected systems that ensure consistency across every touchpoint.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="7" y1="17" x2="17" y2="7" />
        <polyline points="7 7 17 7 17 17" />
      </svg>
    ),
    title: "Business Impact",
    body: "Our work is built to create clarity, strengthen perception and support long-term growth.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    body: "We learn about your business, audience and goals.",
    variant: "maroon",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Define",
    body: "We define the strategy, positioning and visual direction.",
    variant: "dark",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="2" x2="12" y2="6" />
        <line x1="12" y1="18" x2="12" y2="22" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="18" y1="12" x2="22" y2="12" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Design",
    body: "We craft visuals and experiences with purpose.",
    variant: "maroon",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Systemise",
    body: "We build connected systems that ensure consistency.",
    variant: "dark",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Implement",
    body: "We bring everything to life across touchpoints.",
    variant: "maroon",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.26-1.5 1.76-2.34l-3-3c-.84.5-1.63 1.05-2.34 1.76z" />
        <path d="M15 9l-6 6" />
        <path d="M9 15l-3-3 7.5-7.5c1.77-1.77 4.64-1.77 6.41 0 1.77 1.77 1.77 4.64 0 6.41L12 18l-3-3z" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Support",
    body: "We support, refine and evolve as your brand grows.",
    variant: "dark",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
];

const principles = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
        <line x1="12" y1="2" x2="12" y2="22" />
      </svg>
    ),
    title: "Clarity",
    body: "We make your brand easy to understand and impossible to ignore.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Craft",
    body: "We care about the details that shape perception and build trust.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Collaboration",
    body: "We work closely with you as partners, not just service providers.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.178 8c5.096 0 5.096 8 0 8-2.305 0-4.37-1.715-6.178-4 1.808-2.285 3.873-4 6.178-4z" />
        <path d="M5.822 8C.726 8 .726 16 5.822 16c2.305 0 4.37-1.715 6.178-4-1.808-2.285-3.873-4-6.178-4z" />
      </svg>
    ),
    title: "Longevity",
    body: "We design systems that are flexible, future-proof and built to last.",
  },
];

const stats = [
  { value: "6+", label: "Years of Experience" },
  { value: "100+", label: "Projects Completed" },
  { value: "20+", label: "Industries Served" },
  { value: "98%", label: "Client Satisfaction" },
];

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <main className={styles.page}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>ABOUT NIRELA</p>
          <h1>
            We Bring Clarity
            <br />
            to Your <em>Brand.</em>
          </h1>
          <p>
            Nirela Designs is a brand identity &amp; visual systems consultancy
            helping businesses build meaningful brands that communicate with
            clarity, remain consistent, and create long-term value.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryBtn} href="/consultation">
              Book a Consultation <span>&rarr;</span>
            </a>
            <Link className={styles.ghostBtn} href="/#work">
              View Our Work <span>&rarr;</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImageSlot}>
            <Image
              src="/images/about-hero.png"
              alt="Nirela Designs black and burgundy brand identity stationery"
              fill
              priority
              sizes="(max-width: 1100px) 100vw, 52vw"
            />
          </div>
        </div>
      </section>

      {/* ── Why We Exist ─────────────────────────────────────────────────── */}
      <section className={styles.whySection}>
        <div className={styles.whyLeft}>
          <p className={styles.eyebrow}>WHY WE EXIST</p>
          <h2>
            Most businesses grow,
            <br />
            but their <em>brand</em>{" "}doesn&apos;t.
          </h2>
        </div>
        <div className={styles.whyDivider} />
        <div className={styles.whyRight}>
          <p>
            Over time, visuals become inconsistent, messages get confused, and
            the brand fails to reflect the quality of the business behind it.
          </p>
          <p className={styles.whyExistEmphasis}>We exist to change that.</p>
          <ul className={styles.problemList}>
            {problems.map((p) => (
              <li key={p}>
                <span className={styles.checkIcon}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Our Purpose (dark) ───────────────────────────────────────────── */}
      <section className={styles.purposeSection}>
        <div className={styles.purposeInner}>
          <div className={styles.purposeLeft}>
            <p className={styles.eyebrowLight}>OUR PURPOSE</p>
            <h2>
              We Build Connected
              <br />
              Brand Systems That
              <br />
              Drive Business
              <br />
              Forward.
            </h2>
          </div>
          <div className={styles.purposeCards}>
            {purposes.map((p) => (
              <article className={styles.purposeCard} key={p.title}>
                <span className={styles.purposeIcon}>{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Approach ─────────────────────────────────────────────────── */}
      <section className={styles.approachSection}>
        <div className={styles.approachHeader}>
          <div className={styles.approachLeft}>
            <p className={styles.eyebrow}>OUR APPROACH</p>
            <h2>
              Intentional.
              <br />
              Systematic.
              <br />
              <em>Collaborative.</em>
              <br />
              Enduring.
            </h2>
            <p>
              We combine strategy, creativity and structured systems to craft
              brands that are not just beautiful — but built for real business
              impact.
            </p>
            <Link className={styles.exploreBtn} href="/process">
              Explore Our Process <span>&rarr;</span>
            </Link>
          </div>

          <div className={styles.approachRight}>
            <div className={styles.stepFlowWrapper}>
              <svg className={styles.waveSvg} viewBox="0 0 600 60" fill="none" preserveAspectRatio="none">
                <path
                  d="M 50 15 Q 100 45 150 45 T 250 15 T 350 45 T 450 15 T 550 45"
                  stroke="#8b001f"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.3"
                />
              </svg>
              <div className={styles.stepFlowGrid}>
                {processSteps.map((step, idx) => (
                  <article
                    className={`${styles.flowStep} ${idx % 2 === 0 ? styles.oddStep : styles.evenStep}`}
                    key={step.title}
                  >
                    <div className={`${styles.flowIconCircle} ${styles[step.variant]}`}>
                      {step.icon}
                    </div>
                    <span className={styles.flowNum}>{step.number}</span>
                    <h4>{step.title}</h4>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Subtle mountain/landscape watermark at bottom of Approach section */}
        <div className={styles.landscapeWatermark}>
          <svg viewBox="0 0 1440 180" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 140L180 80L360 130L540 60L720 120L900 70L1080 130L1260 90L1440 140V180H0V140Z" fill="url(#mountainGrad)" opacity="0.04" />
            <path d="M0 160L240 100L480 140L720 90L960 135L1200 80L1440 125V180H0V160Z" fill="url(#mountainGrad2)" opacity="0.03" />
            <defs>
              <linearGradient id="mountainGrad" x1="720" y1="60" x2="720" y2="180" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8b001f" />
                <stop offset="1" stopColor="#8b001f" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mountainGrad2" x1="720" y1="80" x2="720" y2="180" gradientUnits="userSpaceOnUse">
                <stop stopColor="#121214" />
                <stop offset="1" stopColor="#121214" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* ── Our Principles ───────────────────────────────────────────────── */}
      <section className={styles.principlesSection}>
        <p className={`${styles.eyebrow} ${styles.centered}`}>OUR PRINCIPLES</p>
        <div className={styles.principlesGrid}>
          {principles.map((pr) => (
            <article className={styles.principleCard} key={pr.title}>
              <span className={styles.principleIcon}>{pr.icon}</span>
              <h3>{pr.title}</h3>
              <p>{pr.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Stats (dark) ─────────────────────────────────────────────────── */}
      <section className={styles.statsSection}>
        <div className={styles.statsInner}>
          {stats.map((s, index) => (
            <article className={styles.stat} key={s.label}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
              {index < stats.length - 1 && <span className={styles.statDivider} />}
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className={styles.cta} id="contact">
        <div>
          <h2>
            Let&apos;s build a brand that
            <br />
            creates clarity and impact.
          </h2>
        </div>
        <p>
          Have a project in mind or need guidance?
          <br />
          We&apos;d love to hear about it.
        </p>
        <a href="/consultation" className={styles.ctaBtn}>
          Book a Consultation <span>&rarr;</span>
        </a>
      </section>

    </main>
  );
}

