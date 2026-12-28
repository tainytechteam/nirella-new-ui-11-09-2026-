import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import styles from "./consultation.module.css";

export const metadata: Metadata = {
  title: "Book a Brand Consultation | Nirela Designs",
  description: "Tell us about your business and goals. Nirela Designs will review your project and get back to you within one business day.",
};

const expectations = [
  { icon: "⌕", title: "Understand", body: "We learn about your business, challenges and goals." },
  { icon: "◎", title: "Analyse", body: "We analyse your brand, market and opportunities." },
  { icon: "▤", title: "Recommend", body: "We suggest the right strategy and solution for you." },
  { icon: "▣", title: "Consult", body: "We schedule a consultation to discuss everything in detail." },
];

const details = [
  { title: "Duration", body: "45–60 minutes" },
  { title: "Format", body: "Google Meet (Online) or In-person" },
  { title: "Cost", body: "LKR 10,000 (Redeemable with project)" },
  { title: "Response Time", body: "Within 24 hours" },
  { title: "Availability", body: "Monday – Friday, 9:00 AM – 5:00 PM (Sri Lanka Time)" },
];

export default function ConsultationPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image src="/images/consultation-hero.png" alt="Nirela Designs black notebook and pen on a dark studio desk" fill priority sizes="100vw" />
        <div className={styles.heroShade} />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Book a Consultation</p>
          <h1>Let’s build something<br />meaningful together.</h1>
          <p>Share a few details about your business and goals. We’ll understand your needs and get back with the right next steps.</p>
        </div>
      </section>

      <section className={styles.bookingLayout}>
        <aside className={styles.sidebar}>
          <p className={styles.eyebrow}>What to Expect <span>＋</span></p>
          <div className={styles.expectations}>
            {expectations.map((item) => <article key={item.title}><span className={styles.expectIcon} aria-hidden="true">{item.icon}</span><div><h2>{item.title}</h2><p>{item.body}</p></div></article>)}
          </div>
          <div className={styles.consultDetails}>
            <p className={styles.eyebrow}>Consultation Details</p>
            {details.map((item, index) => <div className={styles.detail} key={item.title}><span aria-hidden="true">{["◷", "▣", "♧", "◷", "▦"][index]}</span><div><h2>{item.title}</h2><p>{item.body}</p></div></div>)}
          </div>
          <div className={styles.helpCard}><span aria-hidden="true">✉</span><div><h2>Not sure what you need yet?</h2><p>No problem. Book a consultation and we’ll help you figure it out.</p></div></div>
        </aside>
        <InquiryForm kind="consultation" />
      </section>

      <section className={styles.confirmation}><span aria-hidden="true">▣</span><div><h2>We look forward to learning about your business.</h2><p>Our team will review your information and get back to you within 24 hours.</p></div><Link href="/work">View Our Work <span>→</span></Link></section>
    </main>
  );
}
