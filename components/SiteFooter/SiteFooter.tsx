import Link from "next/link";
import Image from "next/image";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <Link className={styles.logo} href="/" aria-label="Nirela Designs home">
            <Image src="/images/nirela_long.png" alt="Nirela Designs" width={250} height={100} />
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
          <Link href="/insights">Insights</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link href="/consultation">Book a Consultation</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <div>
          <h3>Legal</h3>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
        </div>
        <div>
          <h3>Let&apos;s Talk</h3>
          <p>Have a project in mind? We&apos;d love to hear about it.</p>
          <a href="mailto:hello@nireladesigns.com">hello@nireladesigns.com</a>
          <a href="tel:+94771234567">+94 77 123 4567</a>
          <span>Batticaloa, Sri Lanka</span>
        </div>
      </div>
      <p className={styles.copyright}>
        &copy; 2026 Nirela Designs. All rights reserved.
      </p>
    </footer>
  );
}
