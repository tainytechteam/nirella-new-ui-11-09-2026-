"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./work.module.css";

const filters = ["All", "Brand Identity", "Strategy & Consultancy", "Web & Digital"];

const services = [
  { label: "Brand Identity & Visual Systems", href: "/services/brand-identity" },
  { label: "Consultancy & Brand Strategy", href: "/services/consultancy" },
  { label: "Web Design & Digital Experiences", href: "/services/web-design" },
];

const industries = ["All Industries", "Fashion & Apparel", "Food & Beverage", "E-commerce", "Finance & SaaS", "Tourism", "Packaging"];

const projects = [
  { title: "VEROXA", category: "Brand Identity", industry: "Fashion & Apparel", services: ["Brand Identity", "Strategy & Consultancy"], detail: "Streetwear Brand Identity", image: "/images/work-veroxa.png" },
  { title: "FROSTELLA", category: "Brand Identity", industry: "Food & Beverage", services: ["Brand Identity"], detail: "Ice Cream Brand Identity", image: "/images/work-frostella.png" },
  { title: "WEERAA", category: "Web & Digital", industry: "E-commerce", services: ["Web & Digital"], detail: "E-commerce Website", image: "/images/work-weeraa.png" },
  { title: "HERLOC", category: "Brand Identity", industry: "Finance & SaaS", services: ["Brand Identity"], detail: "Finance SaaS Branding", image: "/images/work-herloc.png" },
  { title: "STYLE ICON TOURISM", category: "Brand Identity", industry: "Tourism", services: ["Brand Identity"], detail: "Tourism Brand Identity", image: "/images/work-tourism.png" },
  { title: "HERLOC DASHBOARD", category: "Web & Digital", industry: "Finance & SaaS", services: ["Web & Digital"], detail: "SaaS Platform UI/UX", image: "/images/work-dashboard.png" },
  { title: "TAINY FRAMES", category: "Brand Identity", industry: "Packaging", services: ["Brand Identity"], detail: "Packaging & Brand Identity", image: "/images/work-packaging.png" },
  { title: "VEROXA WEBSITE", category: "Web & Digital", industry: "Fashion & Apparel", services: ["Web & Digital"], detail: "Landing Page Design", image: "/images/work-website.png" },
];

export default function ProjectFilters() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState("All Industries");
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const visibleProjects = projects.filter((project) =>
    (activeFilter === "All" || project.services.includes(activeFilter)) &&
    (activeIndustry === "All Industries" || project.industry === activeIndustry),
  );

  return (
    <section className={styles.workList}>
      <div className={styles.filterTop}>
        <div>
          <p>Filter by Service</p>
          <div className={styles.filters} aria-label="Filter projects by service">
            {filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={activeFilter === filter ? styles.activeFilter : undefined}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
            <div className={styles.servicesMenuWrap}>
              <button
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={styles.servicesMenuButton}
                onClick={() => setServicesOpen((open) => !open)}
                type="button"
              >
                All Services <span aria-hidden="true">⌄</span>
              </button>
              {servicesOpen && (
                <div className={styles.servicesMenu}>
                  {services.map((service) => (
                    <Link href={service.href} key={service.href} onClick={() => setServicesOpen(false)}>
                      {service.label}<span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className={styles.industryMenuWrap}>
          <button aria-expanded={industriesOpen} aria-haspopup="true" className={styles.industryFilter} onClick={() => setIndustriesOpen((open) => !open)} type="button">
            {activeIndustry === "All Industries" ? "Filter by Industry" : activeIndustry} <span aria-hidden="true">⌄</span>
          </button>
          {industriesOpen && <div className={styles.industriesMenu}>
            {industries.map((industry) => <button aria-pressed={activeIndustry === industry} className={activeIndustry === industry ? styles.selectedIndustry : undefined} key={industry} onClick={() => { setActiveIndustry(industry); setIndustriesOpen(false); }} type="button">{industry}</button>)}
          </div>}
        </div>
      </div>

      <p className={styles.resultsCount} aria-live="polite">
        Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
        {activeFilter !== "All" ? ` in ${activeFilter}` : ""}
        {activeIndustry !== "All Industries" ? ` · ${activeIndustry}` : ""}
      </p>

      {visibleProjects.length > 0 ? (
        <div className={styles.projectGrid}>
          {visibleProjects.map((project) => (
            <article className={styles.projectCard} key={project.title}>
              {project.title === "VEROXA" ? (
                <Link className={styles.projectImage} href="/work/veroxa" aria-label="View the VEROXA streetwear brand identity case study">
                  <Image src={project.image} alt={`${project.title} ${project.detail.toLowerCase()} project`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </Link>
              ) : (
                <div className={styles.projectImage}>
                  <Image src={project.image} alt={`${project.title} ${project.detail.toLowerCase()} project`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </div>
              )}
              <div className={styles.projectInfo}>
                <div>
                  <p>{project.category}</p>
                  <h2>{project.title === "VEROXA" ? <Link href="/work/veroxa">{project.title}</Link> : project.title}</h2>
                  <span>{project.detail}</span>
                </div>
                {project.title === "VEROXA" ? (
                  <Link href="/work/veroxa" aria-label="View the VEROXA case study">→</Link>
                ) : (
                  <Link href="/#contact" aria-label={`Start a project like ${project.title}`}>→</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.emptyState}>No projects are listed for this service yet. <Link href="/services">Explore our services →</Link></p>
      )}
    </section>
  );
}
