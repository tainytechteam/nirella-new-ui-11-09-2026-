import Link from "next/link";
import Image from "next/image";
import styles from "./services.module.css";

const principles = [
  {
    icon: "◎",
    title: "Strategic First",
    body: "Every design decision is backed by strategy, research and a deep understanding of your business.",
  },
  {
    icon: "▱",
    title: "System Driven",
    body: "We build connected systems that ensure consistency across every touchpoint.",
  },
  {
    icon: "♧",
    title: "Collaborative",
    body: "We work closely with you as partners to turn ideas into meaningful results.",
  },
  {
    icon: "∞",
    title: "Built to Last",
    body: "Our solutions are crafted to grow with your business and adapt to the future.",
  },
];

const services = [
  {
    number: "01",
    icon: "◇",
    title: "Brand Identity & Visual Systems",
    href: "/services/brand-identity",
    image: "/images/Brand Identity & Visual Systems.png",
    imageAlt: "Brand Identity & Visual Systems",
    body: "We craft distinctive brand identities and visual systems that communicate your value and ensure consistency across every platform and touchpoint.",
    items: [
      "Brand Identity Design",
      "Logo Architecture",
      "Colour & Typography Systems",
      "Visual Guidelines",
      "Brand Applications",
      "Print & Digital Collateral",
      "Packaging Design",
      "Campaign Systems",
    ],
  },
  {
    number: "02",
    icon: "♧",
    title: "Consultancy & Brand Strategy",
    href: "/services/consultancy",
    image: "/images/consultancy&brandstrategy.png",
    imageAlt: "Consultancy & Brand Strategy",
    body: "We help you define your direction, position your brand and make confident decisions that drive growth and long-term value.",
    items: [
      "Brand Discovery & Audit",
      "Market & Competitor Analysis",
      "Brand Positioning",
      "Audience & Messaging Strategy",
      "Visual Direction",
      "Brand Architecture",
      "Rebranding Consultancy",
      "Implementation Guidance",
    ],
  },
  {
    number: "03",
    icon: "▣",
    title: "Web Design & Digital Experiences",
    href: "/services/web-design",
    image: "/images/Web Design & Digital Experiences.png",
    imageAlt: "Web Design & Digital Experiences",
    body: "We design and build modern websites and digital experiences that are fast, responsive and built to deliver real business impact.",
    items: [
      "Website Strategy",
      "UI/UX Design",
      "Landing Pages",
      "E-Commerce Design",
      "Custom Development",
      "CMS Integration",
      "Performance & SEO",
      "Maintenance & Support",
    ],
  },
];

const process = [
  {
    icon: "01",
    title: "01. Discover",
    body: "We learn about your business, audience and goals.",
  },
  {
    icon: "02",
    title: "02. Define",
    body: "We define the strategy, positioning and visual direction.",
  },
  {
    icon: "03",
    title: "03. Design",
    body: "We craft visuals and experiences with purpose.",
  },
  {
    icon: "04",
    title: "04. Systemise",
    body: "We build connected systems that ensure consistency.",
  },
  {
    icon: "05",
    title: "05. Implement",
    body: "We bring everything to life across touchpoints.",
  },
  {
    icon: "06",
    title: "06. Support",
    body: "We support, refine and evolve as your brand grows.",
  },
];

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Our Services</p>
          <h1>
            Services That
            <br />
            Build <em>Stronger</em> Brands.
          </h1>
          <p>
            From brand strategy to digital experiences, we create connected
            systems that bring clarity, consistency and meaning to every
            touchpoint of your business.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/consultation">
              Book a Consultation <span>&rarr;</span>
            </a>
            <Link className={styles.textButton} href="/#work">
              See Our Work <span>&rarr;</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="Hero image area">
          <div className={styles.heroImageSlot}>
            <Image
              src="/images/services_books.png"
              alt="Services – Nirela Designs"
              fill
              style={{ objectFit: "contain", objectPosition: "center bottom" }}
              priority
            />
          </div>
        </div>
      </section>

      <section className={styles.principles} aria-label="Service principles">
        {principles.map((principle) => (
          <article className={styles.principle} key={principle.title}>
            <span>{principle.icon}</span>
            <div>
              <h2>{principle.title}</h2>
              <p>{principle.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.offer} id="services">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>What We Offer</p>
            <h2>Our Core Service Areas.</h2>
          </div>
          <p>
            Each service is designed to solve real business challenges and
            create long-term value through strategy, design and technology.
          </p>
        </div>

        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article className={styles.serviceCard} key={service.title}>
              <div className={styles.serviceImageSlot}>
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1120px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <span className={styles.cardIcon} aria-hidden="true">{service.icon}</span>
              <div className={styles.cardBody}>
                <small>{service.number}</small>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={service.href}>
                  Explore Service <span>&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.process} id="process">
        <div className={styles.processTitle}>
          <p className={styles.eyebrow}>How We Deliver</p>
          <h2>
            A Process That
            <br />
            Creates <em>Clarity.</em>
          </h2>
        </div>

        <div className={styles.processSteps}>
          {process.map((step, index) => (
            <article className={styles.processStep} key={step.title}>
              <span className={styles.processIcon}>{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {index < process.length - 1 ? (
                <span className={styles.processArrow}>&rarr;</span>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cta} id="contact">
        <h2>
          Let&apos;s Build Something
          <br />
          Meaningful Together.
        </h2>
        <p>
          Have a project in mind or need guidance?
          <br />
          We&apos;d love to hear about it.
        </p>
        <a href="/consultation">
          Book a Consultation <span>&rarr;</span>
        </a>
      </section>
    </main>
  );
}
