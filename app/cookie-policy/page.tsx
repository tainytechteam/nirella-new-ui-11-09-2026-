import type { Metadata } from "next";
import PolicyPage, { type PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Cookie Policy | Nirela Designs", description: "Information about cookies and similar technologies used on the Nirela Designs website." };

const sections: PolicySection[] = [
  { title: "What cookies are", paragraphs: ["Cookies are small text files that a website can store in your browser. Similar technologies can remember preferences or help a website function."] },
  { title: "How this website uses them", paragraphs: ["The current Nirela Designs website does not use analytics or advertising cookies. Standard hosting and browser technologies may process technical information needed to deliver pages and protect the site."] },
  { title: "Third-party services", paragraphs: ["If you follow a link to another website or contact us using an external email or messaging application, that provider may use its own cookies or technologies. Their practices are described by the provider, not by this policy."] },
  { title: "Managing cookies", paragraphs: ["You can review or remove cookies through your browser settings. Blocking all cookies may affect how some websites work. If Nirela Designs adds optional analytics or marketing cookies in the future, this policy will be updated to explain them."] },
  { title: "Questions", paragraphs: ["If you have a question about this policy, contact hello@nireladesigns.com."] },
];

export default function CookiePolicyPage() {
  return <PolicyPage title="Cookie Policy" crumb="Cookie Policy" updated="December 28, 2026" intro="This policy describes the cookies and similar technologies used by the current Nirela Designs website." sections={sections} />;
}
