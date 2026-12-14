import type { Metadata } from "next";
import localFont from "next/font/local";
import "./styles.css";

const archivo = localFont({
  src: "./fonts/archivo-variable.woff2",
  weight: "400 900",
  variable: "--archivo",
  display: "swap",
});

const origin = process.env.POGAZONE_SITE_URL || process.env.PLAYFLOOR_SITE_URL;
const title = "Pogazone | Live Event Play";
const description = "Physical gaming experiences for corporate events, college festivals, exhibitions, weddings and private parties.";

export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title,
  description,
  alternates: origin ? { canonical: "/" } : undefined,
  openGraph: { title, description, type: "website", images: origin ? ["/media/gathering.webp"] : undefined },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={archivo.variable}><body>{children}</body></html>;
}
