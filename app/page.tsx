import type { Metadata } from "next";
import Link from "next/link";
import { Symbol } from "./art";
import { Featured, HeroMotion, Lightbox, RouteMotion } from "./editorial";
import { EventBuilder } from "./event-builder";
import { Signature } from "./signature";
import { galleryItems, getExperience, machines, photos, services } from "./programme";
import { siteUrl, whatsapp } from "./site-config";
import { FinalEnquiry, OccasionPanels, Picture, TextLink } from "./ui";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: "Pogazone | Event Games & Live Stalls", description: "Hands-on games and live stalls for events across India.", images: [photos.hero.src] },
};

export default function Home() {
  return <main id="main" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Pogazone", url: siteUrl, ...(whatsapp ? { contactPoint: { "@type": "ContactPoint", telephone: "+" + whatsapp, contactType: "sales", areaServed: "IN" } } : {}) }).replace(/</g, "\\u003c") }} />
    <RouteMotion />
    <section className="hero" aria-labelledby="intro">
      <HeroMotion>
        <div className="hero-copy">
          <h1 id="intro"><span>Good times.</span>{" "}<span>Great</span>{" "}<span>experiences.</span></h1>
          <p>Hands-on games and live stalls for events across India.</p>
          <div className="action-row"><Link className="fold" href="#booking" data-magnetic>Build your event <Symbol name="arrow" size={20} /></Link><Link className="ink-link" href="/machine-sales">Explore machine sales</Link></div>
        </div>
        <figure className="hero-figure">
          <div className="hero-photo"><Picture photo={photos.hero} preload sizes="(max-width: 740px) 100vw, 54vw" /></div>
          <figcaption>Illustrative imagery</figcaption>
        </figure>
      </HeroMotion>
    </section>

    <section className="service-section wrap" id="games" aria-labelledby="services-heading">
      <div className="section-line"><h2 id="services-heading">Ways to play</h2></div>
      <div className="service-spread">
        {services.map(service => <article key={service.id} className={"service-tile " + service.id}>
          <Link className="service-link" href={"/" + service.id}><div className="service-photo photo-crop"><div data-scroll-image><Picture photo={service.photo} /></div></div>
          <div className="service-copy"><h3>{service.name}</h3><p>{service.copy}</p></div></Link>
        </article>)}
      </div>
      <p className="photo-note">Illustrative imagery</p>
    </section>

    <section className="features" aria-labelledby="featured-heading"><div className="wrap">
      <h2 id="featured-heading">Featured<br />experiences</h2>
      <Featured items={["baton", "foosball", "fridge-magnets", "mehendi"].map(getExperience)} />
    </div></section>

    <section className="booking-section" id="booking" aria-labelledby="booking-heading">
      <div className="wrap"><div className="section-line"><h2 id="booking-heading">Build your event</h2><p>Choose what you’d like to bring. We’ll confirm availability before booking.</p></div><EventBuilder phone={whatsapp} /></div>
    </section>

    <section className="signature" id="puck" aria-labelledby="signature-heading"><div className="wrap signature-grid">
      <div><h2 id="signature-heading">Catch the<br />Moment</h2><p>Start the round. When the baton drops, hit Catch as fast as you can.</p><TextLink href="/play">Play all demos</TextLink></div>
      <Signature />
    </div></section>

    <section className="machines-section wrap" aria-labelledby="machine-heading"><div className="section-line"><h2 id="machine-heading">Machines</h2><TextLink href="/machine-sales">Explore machine sales</TextLink></div>
      <div className="machine-spread">{machines.map(machine => <article key={machine.id}><Link className="service-link" href={"/machine-sales/" + machine.id}><div className="photo-crop"><div data-scroll-image><Picture photo={machine.photo} /></div></div><div className="machine-row"><h3>{machine.name}</h3></div></Link></article>)}</div>
      <p className="photo-note">Illustrative machine images. Ask for current photos and specifications.</p>
    </section>

    <section className="event-section" id="events" aria-labelledby="events-heading"><div className="wrap">
      <div className="section-line"><h2 id="events-heading">Find your occasion</h2><TextLink href="/events">See all events</TextLink></div>
      <OccasionPanels /><p className="photo-note">Illustrative imagery</p>
    </div></section>

    <section className="gallery-section wrap" id="gallery" aria-labelledby="gallery-heading"><div className="section-line"><h2 id="gallery-heading">Gallery</h2><p>Illustrative examples of games and live stalls.</p></div><Lightbox items={galleryItems} /></section>
    <FinalEnquiry />
  </main>;
}
