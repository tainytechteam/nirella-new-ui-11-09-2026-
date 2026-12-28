import type { Metadata } from "next";
import PolicyPage, { type PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy | Nirela Designs", description: "How Nirela Designs handles information when you browse this site or contact us." };

const sections: PolicySection[] = [
  { title: "Information you share with us", paragraphs: ["When you contact Nirela Designs, you may share your name, email address, phone number, business details and information about your project.", "The inquiry forms on this website prepare a message in your device’s email application. The information is sent to us only when you choose to send that email. You may also contact us directly by email or WhatsApp."] },
  { title: "How we use information", paragraphs: ["We use information you choose to share to respond to your inquiry, understand your project, prepare a consultation and communicate about services you request.", "We do not sell personal information. We do not use the current website to run advertising or analytics tracking."] },
  { title: "How information is handled", paragraphs: ["Messages sent to us are handled through the email or messaging provider you use and the communication tools we use to reply. We keep correspondence for as long as it is useful for the inquiry, a resulting project or ordinary business records.", "Please avoid including passwords, payment card details or other sensitive information in an inquiry."] },
  { title: "Your choices", paragraphs: ["You can choose what information to include in a message. You can also contact us to ask about information you have shared or to request that we correct or remove it, subject to records we need to keep for an active project or business purpose."] },
  { title: "External links and updates", paragraphs: ["This site may link to third-party websites and services. Their privacy practices are managed by those providers. We may update this notice when our site or the way we handle inquiries changes. The latest update date is shown above."] },
  { title: "Contact", paragraphs: ["For privacy questions, email hello@nireladesigns.com or use the contact page."] },
];

export default function PrivacyPolicyPage() {
  return <PolicyPage title="Privacy Policy" crumb="Privacy Policy" updated="December 28, 2026" intro="Your privacy matters to us. This page explains what information you may share with Nirela Designs and how we use it when you browse the site or contact us." sections={sections} />;
}
