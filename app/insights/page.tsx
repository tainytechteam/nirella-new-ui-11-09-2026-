import type { Metadata } from "next";
import Link from "next/link";
import InsightsSearch from "./InsightsSearch";
import styles from "./insights.module.css";

export const metadata: Metadata = { title: "Insights | Nirela Designs", description: "Ideas and practical guidance on brand strategy, identity systems and digital design." };

export default function InsightsPage() {
  return <main className={styles.page}><div className={styles.breadcrumb}>Home <span>/</span> Insights <span>/</span> Search</div><div className={styles.top}><div><p className={styles.eyebrow}>Ideas for growing brands</p><h1>Search Results</h1><p>Explore practical thinking on brand strategy, identity and digital experiences.</p></div><InsightsSearch /></div><section className={styles.bottomCta}><div><h2>Have a question about your brand?</h2><p>Letâ€™s talk through the next useful step for your business.</p></div><Link href="/consultation">Book a Consultation <span>â†’</span></Link></section></main>;
}



