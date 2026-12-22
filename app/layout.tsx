import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader, SiteFooter } from "./site-chrome";
import { origin, isPreview } from "./site-config";
import { JsonLd, organization } from "./schema";
import "./styles.css";

const display = localFont({ src: "./fonts/anybody.woff2", weight: "700 900", variable: "--display", display: "swap" });
const body = localFont({ src: "./fonts/hanken.woff2", weight: "400 800", variable: "--body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Pogazone | Game Machines & Event Entertainment in India", template: "%s | Pogazone" },
  description: "Game machine sales, game rentals and live event stalls from Puducherry. Enquire about delivery and events across India.",
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" className={`${display.variable} ${body.variable}`}><body>
    <a className="skip" href="#main">Skip to content</a><SiteHeader />
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, { "@type": "WebSite", name: "Pogazone", url: origin, publisher: { "@id": organization["@id"] } }] }} />
    {children}<SiteFooter />
  </body></html>;
}
