"use client";

import { useMemo, useState } from "react";
import styles from "./faq.module.css";

const categories = ["All Questions", "Services", "Process", "Pricing & Payment", "Timelines", "General"];

const questions = [
  { category: "Services", question: "What services does Nirela Designs offer?", answer: "We work across brand identity and visual systems, brand strategy and consultancy, web design and digital experiences, and selected UI/UX and product design projects." },
  { category: "Process", question: "How does your design process work?", answer: "We begin by understanding your business and audience, define the direction, design the identity or experience, build the system, implement it across agreed touchpoints and support the handover." },
  { category: "Timelines", question: "How long does a typical project take?", answer: "Timing depends on the project scope, feedback and approvals. We’ll outline a proposed schedule in your project proposal before work begins." },
  { category: "Pricing & Payment", question: "Do you work with businesses outside Sri Lanka?", answer: "Yes. We can work remotely with clients in other locations. Calls and project communication are arranged across suitable time zones." },
  { category: "Pricing & Payment", question: "How do you determine the cost of a project?", answer: "We prepare a project fee based on the agreed scope, deliverables, schedule and level of support. You’ll receive the details in writing before work starts." },
  { category: "General", question: "What do I need to get started?", answer: "A short description of your business, goals and what you need is enough to begin a conversation. If you’re not sure which service fits, we can help clarify that together." },
  { category: "Services", question: "How many revisions do you offer?", answer: "Revision rounds are agreed as part of each project scope. We’ll make the review points and feedback process clear in your proposal." },
  { category: "General", question: "Will I own the rights to my brand assets?", answer: "Rights for final approved deliverables are set out in the written project agreement. It also explains how working files, unused concepts and third-party materials are handled." },
  { category: "Services", question: "Do you provide ongoing support after project delivery?", answer: "Yes, ongoing support can be discussed and scoped to suit your needs. The handover and any follow-up support will be described in the project agreement." },
  { category: "Process", question: "Can you help if I don’t know which service I need?", answer: "Absolutely. Share what you’re trying to solve through our consultation form, and we’ll recommend a useful next step." },
];

export default function FaqList() {
  const [category, setCategory] = useState("All Questions");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => questions.filter((item) =>
    (category === "All Questions" || item.category === category) &&
    `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()),
  ), [category, query]);

  return <div className={styles.faqLayout}>
    <nav className={styles.categories} aria-label="FAQ categories">
      <p>Categories</p>
      {categories.map((item) => <button aria-pressed={category === item} className={category === item ? styles.activeCategory : undefined} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}
    </nav>
    <div className={styles.faqContent}>
      <label className={styles.search}> <span className={styles.visuallyHidden}>Search questions</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a question…" /><span aria-hidden="true">⌕</span></label>
      <p className={styles.resultCount} aria-live="polite">{filtered.length} {filtered.length === 1 ? "answer" : "answers"}</p>
      <div className={styles.questions}>
        {filtered.map((item) => <details className={styles.question} key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}
        {filtered.length === 0 && <p className={styles.empty}>No matching questions. Try another search or <button onClick={() => { setQuery(""); setCategory("All Questions"); }} type="button">show all questions</button>.</p>}
      </div>
    </div>
  </div>;
}
