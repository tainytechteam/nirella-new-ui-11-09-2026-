import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./veroxa.module.css";

const challenges = [
  ["◎", "No Clear Positioning", "The brand lacked a defined identity and visual direction."],
  ["♧", "Inconsistent Presence", "Existing visuals didn’t reflect the quality of the product."],
  ["◉", "Low Brand Recall", "No distinctive system made the brand memorable."],
  ["↗", "Limited Scalability", "The identity wasn’t built to grow across categories and markets."],
];

const steps = [
  ["01", "Research & Discovery", "Understanding the brand, audience and market."],
  ["02", "Strategy & Positioning", "Defining the brand’s core, values and positioning."],
  ["03", "Identity Design", "Creating a powerful visual identity that stands out."],
  ["04", "System & Applications", "Building a complete system across touchpoints."],
];

const deliverables = [
  "Brand Strategy & Positioning", "Logo Design & Variations", "Colour Palette",
  "Typography System", "Visual Language", "Brand Guidelines", "Stationery Design",
  "Packaging Design", "Tag & Label Design", "Social Media Templates",
];

const results = [
  ["+63%", "Increase in brand recognition within 3 months."],
  ["+48%", "Growth in social engagement after brand launch."],
  ["3×", "Increase in website conversion rate."],
  ["100%", "Consistent brand experience across all touchpoints."],
];

const gallery = [
  ["/images/veroxa-detail-1.png", "VEROXA garment label application"],
  ["/images/veroxa-detail-2.png", "VEROXA retail hang tag"],
  ["/images/veroxa-detail-3.png", "VEROXA packaging application"],
  ["/images/veroxa-detail-4.png", "VEROXA streetwear apparel"],
];

const related = [
  { name: "FROSTELLA", type: "Brand Identity", detail: "Ice Cream Brand Identity", image: "/images/work-frostella.png" },
  { name: "WEERAA", type: "Web & Digital", detail: "E-commerce Website", image: "/images/work-weeraa.png" },
  { name: "TAINY FRAMES", type: "Brand Identity", detail: "Packaging & Brand Identity", image: "/images/work-packaging.png" },
  { name: "VEROXA WEBSITE", type: "Web & Digital", detail: "Landing Page Design", image: "/images/work-website.png" },
];

export const metadata: Metadata = {
  title: "VEROXA Streetwear Brand Identity | Nirela Designs",
  description: "A complete brand identity system for VEROXA, built around streetwear culture, premium quality, and a confident visual language.",
};

export default function VeroxaProjectPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image className={styles.heroImage} src="/images/veroxa-detail-hero.png" alt="VEROXA black and burgundy streetwear identity presentation" fill priority sizes="100vw" />
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <p className={styles.breadcrumb}><Link href="/work">Work</Link><span>›</span>VEROXA Streetwear Brand Identity</p>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Brand Identity</p>
            <h1>VEROXA</h1>
            <h2>Streetwear Brand Identity</h2>
            <span className={styles.rule} />
            <p className={styles.heroDescription}>A bold identity system for a premium streetwear brand built on attitude, authenticity and detail.</p>
            <dl className={styles.projectFacts}>
              <div><dt>Client</dt><dd>VEROXA</dd></div>
              <div><dt>Industry</dt><dd>Fashion / Apparel</dd></div>
              <div><dt>Service</dt><dd>Brand Identity &amp; Visual Systems</dd></div>
              <div><dt>Year</dt><dd>2024</dd></div>
            </dl>
            <a className={styles.visitLink} href="#solution">View Project <span>→</span></a>
          </div>
        </div>
      </section>

      <section className={styles.challenge}>
        <div className={styles.challengeIntro}>
          <p className={styles.eyebrow}>The Challenge</p>
          <h2>Standing Out in a Saturated Streetwear Market</h2>
          <p>VEROXA needed more than a logo — they needed a complete identity system that could communicate premium quality, street culture and long-term brand vision across every touchpoint.</p>
        </div>
        <div className={styles.challengeGrid}>
          {challenges.map(([icon, title, body]) => (
            <article className={styles.challengeItem} key={title}>
              <span aria-hidden="true">{icon}</span><div><h3>{title}</h3><p>{body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.solution} id="solution">
        <aside className={styles.approach}>
          <p className={styles.eyebrow}>Our Approach</p>
          <h2>Strategy. Identity. System.</h2>
          <p>We combined research, strategy and creative direction to build a brand that’s bold, consistent and future-ready.</p>
          <ol>{steps.map(([number, title, body]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
        </aside>
        <div className={styles.solutionContent}>
          <p className={styles.eyebrow}>The Solution</p>
          <h2>A Complete Brand Identity System</h2>
          <p className={styles.solutionIntro}>We created a confident, minimal and timeless identity that reflects VEROXA’s streetwear attitude and premium quality.</p>
          <div className={styles.systemImage}><Image src="/images/veroxa-system.png" alt="VEROXA stationery, packaging and brand applications" fill sizes="(max-width: 900px) 100vw, 65vw" /></div>
          <div className={styles.gallery}>{gallery.map(([src, alt]) => <div className={styles.galleryImage} key={src}><Image src={src} alt={alt} fill sizes="(max-width: 600px) 50vw, 15vw" /></div>)}</div>
        </div>
      </section>

      <section className={styles.outcomes}>
        <div className={styles.deliverables}>
          <p className={styles.eyebrow}>Deliverables</p>
          <ul>{deliverables.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
        </div>
        <div className={styles.results}>
          <p className={styles.eyebrow}>The Results</p>
          <div className={styles.resultGrid}>{results.map(([value, label]) => <article key={value}><strong>{value}</strong><p>{label}</p></article>)}</div>
        </div>
      </section>

      <section className={styles.related}>
        <div className={styles.projectNav}>
          <Link href="/work"><span>←</span><small>Previous Project</small><strong>HERLOC SaaS Branding</strong></Link>
          <h2>Related Work</h2>
          <Link href="/work"><small>Next Project</small><strong>FROSTELLA Brand Identity</strong><span>→</span></Link>
        </div>
        <div className={styles.relatedGrid}>{related.map((project) => <Link className={styles.relatedCard} href="/work" key={project.name}>
          <div className={styles.relatedImage}><Image src={project.image} alt={`${project.name} project`} fill sizes="(max-width: 700px) 100vw, 25vw" /></div>
          <div className={styles.relatedMeta}><div><p>{project.type}</p><h3>{project.name}</h3><span>{project.detail}</span></div><span className={styles.relatedArrow}>→</span></div>
        </Link>)}</div>
        <Link className={styles.allProjects} href="/work">View All Projects <span>→</span></Link>
      </section>

      <section className={styles.cta}><h2>Have a project in mind?<br />Let&apos;s create something meaningful together.</h2><Link href="/consultation">Book a Consultation <span>→</span></Link></section>
    </main>
  );
}
