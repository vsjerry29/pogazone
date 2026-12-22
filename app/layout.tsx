import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "./ui";
import { Header } from "./header";
import { FloatingWhatsApp, PlanningProvider } from "./planning";
import { siteUrl, whatsappLink } from "./site-config";
import "./styles.css";
import "./refinements.css";
import "./site-extras.css";

const display = localFont({ src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2", weight: "300 700", variable: "--display", display: "swap" });
const body = localFont({ src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Pogazone | Event Games, Live Stalls & Machine Sales", template: "%s | Pogazone" },
  description: "Pogazone offers event game rentals, live creative stalls and game machine sales. Enquire about entertainment and machine delivery across India.",
  openGraph: { type: "website", siteName: "Pogazone", locale: "en_IN", title: "Pogazone | Game Rentals, Live Stalls & Machine Sales", description: "Explore interactive event games, live stalls and machine sales across India.", images: ["/media/editorial-play.webp"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" className={display.variable + " " + body.variable}><body><PlanningProvider><a className="skip" href="#main">Skip to content</a><Header />{children}<Footer /><FloatingWhatsApp href={whatsappLink("Hello Pogazone! I’d like to enquire about an upcoming event.")} /></PlanningProvider></body></html>;
}
