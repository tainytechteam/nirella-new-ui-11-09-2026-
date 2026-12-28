import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Nirela Designs | Let’s Start a Conversation",
  description: "Get in touch with Nirela Designs about your brand, website, or digital product. We usually reply within one business day.",
};

const contactDetails = [
  { icon: "mail", title: "Email", lines: ["hello@nireladesigns.com"], href: "mailto:hello@nireladesigns.com" },
  { icon: "phone", title: "WhatsApp", lines: ["+94 77 123 4567"], href: "https://wa.me/94771234567" },
  { icon: "pin", title: "Location", lines: ["Batticaloa, Sri Lanka", "Remote working worldwide"] },
  { icon: "clock", title: "Business Hours", lines: ["Monday – Friday", "9:00 AM – 5:00 PM (Sri Lanka Time)"] },
];

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroImage}><Image src="/images/contact-hero.png" alt="Nirela Designs notebook and pen on a bright studio desk" fill priority sizes="(max-width: 760px) 100vw, 58vw" /></div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Contact Us</p>
          <h1>Let’s start a <em>conversation.</em><br />We’re here to help.</h1>
          <span className={styles.rule} />
          <p>Have a question, a project idea, or just want to say hello? We’d love to hear from you. Reach out and we’ll get back within 24 hours.</p>
          <a className={styles.emailLink} href="mailto:hello@nireladesigns.com"><span aria-hidden="true">✉</span>hello@nireladesigns.com</a>
        </div>
      </section>

      <section className={styles.contactGrid}>
        <InquiryForm kind="contact" />
        <aside className={styles.contactAside}>
          <p className={styles.asideTitle}>Get in touch</p>
          <span className={styles.rule} />
          <p className={styles.asideIntro}>You can also reach us directly through the following channels.</p>
          <div className={styles.details}>
            {contactDetails.map((detail) => {
              const content = <><span className={styles.detailIcon} aria-hidden="true">{detail.icon === "mail" ? "✉" : detail.icon === "phone" ? "◉" : detail.icon === "pin" ? "⌖" : "◷"}</span><span><strong>{detail.title}</strong>{detail.lines.map((line) => <span className={styles.detailLine} key={line}>{line}</span>)}</span></>;
              return detail.href ? <a className={styles.detail} href={detail.href} key={detail.title}>{content}</a> : <div className={styles.detail} key={detail.title}>{content}</div>;
            })}
          </div>
        </aside>
      </section>

      <section className={styles.infoStrip}>
        <article><span className={styles.infoIcon} aria-hidden="true">▣</span><div><h2>Schedule a Consultation</h2><p>Book a 45–60 minute call to discuss your project in detail.</p><Link href="/consultation">Book a Consultation <span>→</span></Link></div></article>
        <article><span className={styles.infoIcon} aria-hidden="true">◉</span><div><h2>Quick Response</h2><p>We typically respond to all inquiries within 24 hours.</p><a href="mailto:hello@nireladesigns.com">Let’s talk! <span>→</span></a></div></article>
        <article><span className={styles.infoIcon} aria-hidden="true">◎</span><div><h2>Connect with us</h2><p>Follow up by email or WhatsApp for project updates.</p><a href="https://wa.me/94771234567">Message on WhatsApp <span>→</span></a></div></article>
      </section>

      <section className={styles.cta}><div><p>Ready to build a brand with clarity and impact?</p><h2>We’re ready when you are.</h2></div><Link href="/consultation">Book a Consultation <span>→</span></Link></section>
    </main>
  );
}
