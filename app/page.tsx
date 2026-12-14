import Image from "next/image";
import { Mark, PrintTrails, Symbol } from "./art";
import { EventSite } from "./event-site";

export default function Home() {
  const phone = process.env.POGAZONE_WHATSAPP?.trim() || process.env.PLAYFLOOR_WHATSAPP?.trim() || "918110057884";
  const whatsappNumber = /^[1-9][0-9]{6,14}$/.test(phone) ? phone : null;

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="mast" id="top">
      <div className="wrap mast-grid">
        <a className="brand" href="#top" aria-label="Pogazone home"><Mark />pogazone</a>
        <nav aria-label="Main navigation"><a href="#games">Games</a><a href="#events">Events</a><a href="#puck">Play a demo</a></nav>
        <a className="strike mast-action" href="#booking">Book an event <span><Symbol name="arrow" size={18} /></span></a>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap poster">
          <h1 id="hero-title">Event gaming</h1>
          <div className="hero-stage">
            <PrintTrails />
            <div className="hero-cutout"><Image src="/media/press-hero.webp" alt="Halftone illustration of two players lunging for a tabletop puck" fill sizes="(max-width: 680px) 100vw, 73vw" preload /></div>
            <div className="hero-message">
              <p>Interactive games for company events, festivals and private celebrations.</p>
              <a className="strike dark-strike" href="#games">Explore the games <span><Symbol name="down" size={19} /></span></a>
            </div>
          </div>
        </div>
      </section>
      <EventSite phone={whatsappNumber} />
    </main>
    <footer className="footer">
      <div className="wrap footer-grid">
        <a className="brand" href="#top" aria-label="Pogazone home"><Mark />pogazone</a>
        <p>AI-generated illustrations depict example game and event settings.</p>
        <a className="ink-link" href="#top">Back to top <Symbol name="down" size={17} /></a>
      </div>
    </footer>
  </>;
}
