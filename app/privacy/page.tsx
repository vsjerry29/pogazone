import type { Metadata } from "next";
import Link from "next/link";
import { whatsappLink } from "../site-config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Pogazone’s website handles event selections and information shared in enquiries.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const contact = whatsappLink("Hello Pogazone, I have a privacy enquiry.");
  return <main id="main" className="wrap privacy-page" tabIndex={-1}>
    <h1>Privacy policy</h1>
    <section><h2>Event selections</h2><p>The event planner stores selected experiences and event details in your browser’s local storage so they remain available when you return. You can remove selections in the planner or clear the site’s data in your browser.</p></section>
    <section><h2>Enquiries</h2><p>When you choose to send an enquiry, the website prepares a WhatsApp message using the details you entered. You review and send it through WhatsApp. WhatsApp’s own privacy policy applies to its service.</p><p><a className="ink-link" href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noreferrer">WhatsApp privacy policy</a></p></section>
    <section><h2>Privacy questions</h2><p>For questions about information you have shared with Pogazone{contact ? ", contact us on WhatsApp." : ", use the contact options on this website."}</p>{contact && <a className="ink-link" href={contact} target="_blank" rel="noopener noreferrer">Contact Pogazone</a>}</section>
    <Link className="ink-link" href="/">Return home</Link>
  </main>;
}
