"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import styles from "./insights.module.css";

const articles = [
  { category: "Brand Strategy", date: "May 28, 2026", title: "Why Brand Clarity Always Comes Before Great Design", excerpt: "Strong brands start with a clear direction. Here’s why clarity is the foundation of every lasting identity.", image: "/images/about-hero.png" },
  { category: "Brand Strategy", date: "May 20, 2026", title: "How to Position Your Brand in a Competitive Market", excerpt: "Define the space your brand can own, then express it consistently across the places customers meet you.", image: "/images/work-veroxa.png" },
  { category: "Brand Identity", date: "May 12, 2026", title: "5 Smart Strategies for Brands Ready to Grow", excerpt: "Avoid common identity mistakes and build a system that grows with your business.", image: "/images/work-herloc.png" },
  { category: "Brand Strategy", date: "May 04, 2026", title: "From Purpose to Positioning: Building a Clear Brand Foundation", excerpt: "A useful brand foundation connects your purpose with your audience and the experience you deliver.", image: "/images/about-process.png" },
  { category: "Brand Identity", date: "Apr 22, 2026", title: "The Role of Research in Building a Strong Brand Strategy", excerpt: "Research helps teams make confident choices about audience, visual direction and language.", image: "/images/veroxa-system.png" },
  { category: "Digital Design", date: "Apr 10, 2026", title: "A Connected Website That Makes Your Brand Easier to Choose", excerpt: "A digital experience should carry your brand clearly from the first impression to the next step.", image: "/images/work-weeraa.png" },
];

export default function InsightsSearch() {
  const [query, setQuery] = useState("brand strategy");
  const results = useMemo(() => articles.filter((article) => `${article.category} ${article.title} ${article.excerpt}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  return <>
    <form className={styles.search} onSubmit={(event) => event.preventDefault()}>
      <label className={styles.visuallyHidden} htmlFor="insights-search">Search insights</label>
      <input id="insights-search" onChange={(event) => setQuery(event.target.value)} placeholder="Search insights…" value={query} />
      <button aria-label="Search insights" type="submit">⌕</button>
    </form>
    <p className={styles.count}>Showing results for “{query || "all insights"}” · {results.length} {results.length === 1 ? "result" : "results"}</p>
    <div className={styles.results}>
      {results.map((article) => <article className={styles.result} key={article.title}>
        <div className={styles.thumb}><Image src={article.image} alt="" fill sizes="100px" /></div>
        <div className={styles.resultCopy}><p className={styles.meta}>{article.category} <span>·</span> {article.date}</p><h2>{article.title}</h2><p>{article.excerpt}</p></div>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </article>)}
      {results.length === 0 && <p className={styles.empty}>No articles match that search. Try “brand”, “identity”, or “digital”.</p>}
    </div>
  </>;
}
