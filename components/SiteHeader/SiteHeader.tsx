"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/#insights" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const consultationHref = pathname === "/work" ? "#contact" : "/#contact";

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} href="/" aria-label="Nirela Designs home">
          <Image
            className={styles.logoLong}
            src="/images/nirela_long.png"
            alt="Nirela Designs"
            width={250}
            height={100}
            priority
          />
          <Image
            className={styles.logoShort}
            src="/images/nirelalogo.png"
            alt="Nirela Designs"
            width={64}
            height={64}
            priority
          />
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                className={isActive ? styles.active : undefined}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link className={styles.cta} href={consultationHref}>
          Book a Consultation <span>&rarr;</span>
        </Link>
      </div>
    </header>
  );
}
