import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqList from "./FaqList";
import styles from "./faq.module.css";

export const metadata: Metadata = { title: "Frequently Asked Questions | Nirela Designs", description: "Answers about Nirela Designs services, process, project pricing and timelines." };

export default function FaqPage() {
  return <main className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.heroImage}><Image src="/images/consultation-hero.png" alt="Nirela Designs notebook and pen" fill priority sizes="(max-width:700px) 100vw,50vw" /></div>
      <div className={styles.heroCopy}><p className={styles.eyebrow}>Help Centre</p><h1>Frequently Asked Questions</h1><p>Find answers to common questions about our services, process and working together.</p></div>
    </section>
    <FaqList />
    <section className={styles.help}><div><span aria-hidden="true">✉</span><div><h2>Still have a question?</h2><p>We’re here to help. Tell us what you need and we’ll point you in the right direction.</p></div></div><Link href="/contact">Get in touch <span>→</span></Link></section>
  </main>;
}
