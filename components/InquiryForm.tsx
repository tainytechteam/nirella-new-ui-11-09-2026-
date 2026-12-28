"use client";

import { useState, type FormEvent } from "react";
import styles from "./InquiryForm.module.css";

type InquiryFormProps = { kind: "contact" | "consultation" };

export default function InquiryForm({ kind }: InquiryFormProps) {
  const consultation = kind === "consultation";
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = consultation ? "Consultation request" : `Website inquiry: ${data.get("subject") || "New message"}`;
    const lines = Array.from(data.entries()).map(([key, value]) => `${key}: ${value}`);
    setStatus("Opening your email app with your message…");
    window.location.href = `mailto:hello@nireladesigns.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {consultation ? (
        <>
          <header className={styles.formHeader}>
            <h2>Tell us about your project</h2>
            <p>Please fill out the form below. The more details you provide, the better we can prepare for our discussion.</p>
          </header>
          <fieldset>
            <legend>1. Your Details</legend>
            <div className={styles.grid}>
              <label>Full Name <b>*</b><input name="Full name" autoComplete="name" placeholder="Your full name" required /></label>
              <label>Email Address <b>*</b><input name="Email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              <label>Phone / WhatsApp <b>*</b><input name="Phone / WhatsApp" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" required /></label>
              <label>Job Title / Position<input name="Job title" placeholder="e.g. Founder, Marketing Manager" /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>2. Business Information</legend>
            <div className={styles.grid}>
              <label>Business / Brand Name <b>*</b><input name="Business / brand" autoComplete="organization" placeholder="Your business or brand name" required /></label>
              <label>Industry <b>*</b><select name="Industry" defaultValue="" required><option value="" disabled>Select your industry</option><option>Fashion &amp; Apparel</option><option>Food &amp; Beverage</option><option>Technology &amp; SaaS</option><option>Professional Services</option><option>Retail &amp; E-commerce</option><option>Other</option></select></label>
              <label>Website (if available)<input name="Website" type="url" placeholder="https://example.com" /></label>
              <label>Business Location<input name="Business location" autoComplete="address-level2" placeholder="City, Country" /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>3. About Your Project</legend>
            <div className={styles.grid}>
              <label className={styles.full}>What services are you interested in? <b>*</b><select name="Interested service" defaultValue="" required><option value="" disabled>Select service</option><option>Brand Identity &amp; Visual Systems</option><option>Consultancy &amp; Brand Strategy</option><option>Web Design &amp; Digital Experiences</option><option>UI/UX &amp; Product Design</option><option>Not sure yet</option></select></label>
              <label className={styles.full}>Tell us about your project and goals <b>*</b><textarea name="Project and goals" placeholder="Describe your business, the problem you want to solve, and your goals with this project." required rows={4} /></label>
              <label>Expected Timeline<select name="Timeline" defaultValue=""><option value="" disabled>Select timeline</option><option>As soon as possible</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>Flexible</option></select></label>
              <label>Estimated Budget<select name="Budget" defaultValue=""><option value="" disabled>Select budget range</option><option>Under LKR 100,000</option><option>LKR 100,000–300,000</option><option>LKR 300,000–750,000</option><option>LKR 750,000+</option><option>To be discussed</option></select></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>4. How Did You Find Us?</legend>
            <div className={styles.grid}>
              <label>How did you hear about Nirela Designs?<select name="How they found us" defaultValue=""><option value="" disabled>Select an option</option><option>Google Search</option><option>Instagram</option><option>LinkedIn</option><option>Referral</option><option>Behance</option><option>Other</option></select></label>
              <label className={styles.full}>Anything else we should know?<input name="Additional information" placeholder="Anything that will help us understand your project better." /></label>
            </div>
          </fieldset>
        </>
      ) : (
        <>
          <header className={styles.formHeader}>
            <h2>Send us a message</h2>
            <p>Fill in the form below and we’ll get back to you as soon as possible.</p>
          </header>
          <div className={styles.grid}>
            <label>Full Name <b>*</b><input name="Full name" autoComplete="name" placeholder="Your full name" required /></label>
            <label>Email Address <b>*</b><input name="Email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label>Phone / WhatsApp<input name="Phone / WhatsApp" type="tel" autoComplete="tel" placeholder="+94 7X XXX XXXX" /></label>
            <label>Subject<input name="subject" placeholder="How can we help?" /></label>
            <label className={styles.full}>Company / Brand Name<input name="Company / brand" autoComplete="organization" placeholder="Your company or brand name" /></label>
            <label className={styles.full}>Message <b>*</b><textarea name="Message" placeholder="Tell us about your project, idea or inquiry…" required rows={5} /></label>
          </div>
        </>
      )}
      <label className={styles.consent}><input name="Permission to follow up" type="checkbox" required /><span>I agree to be contacted about this {consultation ? "consultation request" : "message"}.</span></label>
      <div className={styles.submitRow}>
        {status && <p className={styles.status} role="status">{status}</p>}
        <button className={styles.submit} type="submit">{consultation ? "Submit Request" : "Send Message"}<span aria-hidden="true">→</span></button>
      </div>
      <p className={styles.directEmail}>You can also email us directly at <a href="mailto:hello@nireladesigns.com">hello@nireladesigns.com</a>.</p>
    </form>
  );
}
