import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <Link className={styles.logo} href="/" aria-label="Nirela Designs home">
            <span className={styles.logoMark}>ND</span>
            <span className={styles.logoText}>
              <strong>NIRELA</strong>
              <small>DESIGNS</small>
            </span>
          </Link>
          <p>
            We are a brand identity and visual consultancy helping businesses
            build meaningful brands with clarity and purpose.
          </p>
          <div className={styles.socials}>
            <span>◎</span>
            <span>Be</span>
            <span>in</span>
          </div>
        </div>

        <div>
          <h3>Services</h3>
          <Link href="/services">Brand Identity & Visual Systems</Link>
          <Link href="/services">Web Design & Digital Experiences</Link>
          <Link href="/services">UI/UX & Product Design</Link>
          <Link href="/services">Consultancy & Strategy</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/#about">About Us</Link>
          <Link href="/process">Process</Link>
          <Link href="/work">Work</Link>
          <Link href="/#insights">Insights</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div>
          <h3>Legal</h3>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
        <div>
          <h3>Let&apos;s Talk</h3>
          <p>Have a project in mind? We&apos;d love to hear about it.</p>
          <a href="mailto:hello@nireladesigns.com">hello@nireladesigns.com</a>
          <a href="tel:+94771254667">+94 77 125 4667</a>
          <span>Matale, Sri Lanka</span>
        </div>
      </div>
      <p className={styles.copyright}>
        &copy; 2026 Nirela Designs. All rights reserved.
      </p>
    </footer>
  );
}
