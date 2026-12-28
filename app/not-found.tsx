import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page Not Found | Nirela Designs", description: "The page you’re looking for doesn’t exist or may have moved." };

export default function NotFound() {
  return <main className={styles.page}><section className={styles.content}><div className={styles.copy}><p className={styles.code}>404</p><p className={styles.eyebrow}>Page not found</p><h1>Looks like this page took a different turn.</h1><p>Sorry, the page you’re looking for doesn’t exist or may have moved.</p><Link className={styles.homeButton} href="/">Go to Homepage <span>→</span></Link><Link className={styles.backLink} href="/work">Back to Our Work</Link></div><div className={styles.image}><Image src="/images/not-found-chair.png" alt="A black chair in a bright studio" fill sizes="(max-width:700px) 70vw, 35vw" /></div></section><aside className={styles.help}><span aria-hidden="true">✉</span><p><strong>Need help finding something?</strong><br />We’re here to help.</p><Link href="/contact">Contact Us <span>→</span></Link></aside></main>;
}
