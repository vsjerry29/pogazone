import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "./ui";
import { Header } from "./header";
import { FloatingWhatsApp, PlanningProvider } from "./planning";
import { siteUrl, whatsappLink } from "./site-config";
import "./styles.css";
import "./refinements.css";

const display = localFont({ src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2", weight: "300 700", variable: "--display", display: "swap" });
const body = localFont({ src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", variable: "--body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Pogazone | Event Games, Live Stalls & Machine Sales", template: "%s | Pogazone" },
  description: "Bring hands-on games and live experience stalls to corporate events, festivals, exhibitions and celebrations across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" className={display.variable + " " + body.variable}><body><PlanningProvider><a className="skip" href="#main">Skip to content</a><Header />{children}<Footer /><FloatingWhatsApp href={whatsappLink("Hello Pogazone! I’d like to enquire about an upcoming event.")} /></PlanningProvider></body></html>;
}
