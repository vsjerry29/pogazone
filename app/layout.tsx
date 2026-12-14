import type { Metadata } from "next";
import localFont from "next/font/local";
import "./styles.css";

const display = localFont({ src: "./fonts/anybody.woff2", weight: "700 900", variable: "--display", display: "swap" });
const body = localFont({ src: "./fonts/hanken.woff2", weight: "400 800", variable: "--body", display: "swap" });

const origin = process.env.POGAZONE_SITE_URL || process.env.PLAYFLOOR_SITE_URL;
const title = "Pogazone | Interactive Event Gaming";
const description = "Bring Catch the Baton and Foosball to your event, with board games and TV-based motion games on request.";

export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title,
  description,
  alternates: origin ? { canonical: "/" } : undefined,
  openGraph: { title, description, type: "website", images: origin ? ["/media/press-event.webp"] : undefined },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
