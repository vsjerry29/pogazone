import type { Metadata } from "next";
import localFont from "next/font/local";
import { PlaygroundHero } from "./playground-hero";
import { PlaygroundIntro } from "./playground-intro";
import { introBoot, introCriticalCss } from "./playground-boot";
import { EventBuilder } from "./event-builder";
import { HomeDiscovery } from "./home-discovery";
import { HomeEvents, HomeGallery, HomeMachines } from "./home-sections";
import { HomeAbout, HomeAdvantages, HomeAgencies, HomeCoverage, HomeFaq, HomeFinal, HomeProcess, questions } from "./home-information";
import { HomeScrollMotion } from "./home-scroll-motion";
import { experiences, featuredExperience, photos } from "./programme";
import { absoluteUrl, whatsapp } from "./site-config";
import { JsonLd, organization } from "./schema";
import "./homepage.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: "Explore game rentals, live stalls and game machine sales from Pogazone. Enquire about event entertainment and machine delivery across India.",
  openGraph: { type: "website", title: "Pogazone | Event Games, Live Stalls & Machine Sales", description: "Explore game rentals, live stalls and machine sales for events and venues across India.", url: "/", images: [photos.hero.src] },
};

const heroFont = localFont({ src: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-italic.woff2", weight: "800", style: "italic", variable: "--hero-display", display: "swap" });
const featuredIds = ["baton", "foosball", "fridge-magnets", "mehendi"];

export default function Home() {
  const curated = featuredIds.map(featuredExperience);
  const catalogue = [...curated, ...experiences.filter(item => !featuredIds.includes(item.id))];
  return <main id="main" tabIndex={-1} className={"home-page " + heroFont.variable}>
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { ...organization, ...(whatsapp ? { contactPoint: { "@type": "ContactPoint", telephone: "+" + whatsapp, contactType: "sales", areaServed: "IN" } } : {}) },
      ...[{ name: "Event game rentals", path: "/game-rentals" }, { name: "Live event stalls", path: "/live-stalls" }, { name: "Game machine sales", path: "/machine-sales" }].map(service => ({
        "@type": "Service", name: service.name, url: absoluteUrl(service.path), areaServed: organization.areaServed, provider: { "@id": organization["@id"] },
      })),
      { "@type": "FAQPage", mainEntity: questions.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    ] }} />
    <style dangerouslySetInnerHTML={{ __html: introCriticalCss }} />
    <script dangerouslySetInnerHTML={{ __html: introBoot }} />
    <section className={"playground-hero " + heroFont.variable} aria-labelledby="intro">
      <PlaygroundIntro />
      <PlaygroundHero />
    </section>
    <HomeDiscovery items={catalogue} />
    <HomeAbout />
    <HomeEvents />
    <HomeProcess />
    <HomeAdvantages />
    <HomeMachines />
    <HomeCoverage />
    <HomeAgencies />
    <section className="home-booking home-section" id="booking" aria-labelledby="booking-heading">
      <div className="home-container">
        <div className="home-booking-heading"><h2 id="booking-heading">Build your event.</h2></div>
        <EventBuilder phone={whatsapp} />
      </div>
    </section>
    <HomeGallery />
    <HomeFaq />
    <HomeFinal />
    <HomeScrollMotion />
  </main>;
}
