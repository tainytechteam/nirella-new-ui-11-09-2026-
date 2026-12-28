import type { Metadata } from "next";
import PolicyPage, { type PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Terms and Conditions | Nirela Designs", description: "Terms for using the Nirela Designs website and working with our creative studio." };

const sections: PolicySection[] = [
  { title: "Using this website", paragraphs: ["You may browse this website for information about Nirela Designs and our services. Please do not misuse the site, interfere with its operation or use its content in a way that violates another person’s rights."] },
  { title: "Services", paragraphs: ["We provide brand strategy, identity, design and digital services. The exact scope, deliverables, schedule, fees and working arrangements for a project are confirmed in a separate written proposal or agreement before work begins."] },
  { title: "Project agreement", paragraphs: ["A project starts after both sides agree to the project scope and terms in writing. If these website terms differ from a signed or otherwise agreed project document, the project document governs that project."] },
  { title: "Fees and payments", paragraphs: ["Project fees, payment timing, taxes and any deposits are set out in the project agreement. Work may be paused if an agreed payment is overdue, subject to the terms agreed for that project."] },
  { title: "Revisions and approvals", paragraphs: ["The number of revision rounds and approval points are defined in the project agreement. You are responsible for reviewing work and providing clear feedback within the agreed timeframes. Requests outside the agreed scope may require a separate estimate."] },
  { title: "Intellectual property", paragraphs: ["Each project agreement explains the rights for final deliverables, working files, third-party materials and any work that is not selected. Unless otherwise agreed in writing, Nirela Designs retains its pre-existing methods, tools and reusable materials."] },
  { title: "Client responsibilities", paragraphs: ["You agree to provide accurate information, timely feedback and materials you have the right to use. You are responsible for checking that supplied names, claims, product details and materials are suitable for your intended use."] },
  { title: "Availability and liability", paragraphs: ["We work to meet agreed schedules, but timing can depend on receiving information and approvals from you and from third parties. To the extent permitted by applicable law, this website is provided as available and project-specific responsibilities are governed by the written project agreement."] },
  { title: "Changes and contact", paragraphs: ["We may update these website terms as the site or our services change. For questions about a project, refer to its written agreement. For general questions, contact hello@nireladesigns.com."] },
];

export default function TermsPage() {
  return <PolicyPage title="Terms and Conditions" crumb="Terms and Conditions" updated="December 28, 2026" intro="These terms cover use of the Nirela Designs website. Project-specific services, deliverables, fees and timelines are confirmed separately in writing." sections={sections} columns />;
}
