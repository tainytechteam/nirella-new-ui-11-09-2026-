import type { Metadata } from "next";
import Link from "next/link";
import styles from "./thank-you.module.css";

export const metadata: Metadata = { title: "Thank You | Nirela Designs", description: "Thank you for getting in touch with Nirela Designs." };

const nextSteps = [
  ["01", "We review your message", "We’ll take a look at the details you shared."],
  ["02", "We get in touch", "We’ll reply by email or phone, usually within one business day."],
  ["03", "Let’s build something great", "If it feels like a fit, we’ll agree on the right next step together."],
];

export default function ThankYouPage() {
  return <main className={styles.page}><section className={styles.card}><span className={styles.check} aria-hidden="true">✓</span><p className={styles.eyebrow}>Nirela Designs</p><h1>Thank you!</h1><p className={styles.lead}>If you’ve just sent us a message, we appreciate you reaching out. We’ll review it and get back to you within one business day.</p><div className={styles.next}><h2>What happens next?</h2>{nextSteps.map(([number,title,body])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div><Link className={styles.button} href="/">Back to Homepage <span>→</span></Link><p className={styles.fallback}>If you haven’t sent your message yet, <Link href="/contact">contact us here</Link>.</p></section></main>;
}
