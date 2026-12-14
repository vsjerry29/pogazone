import Image from "next/image";
import { Baton, Court, Mark, Symbol } from "./art";
import { EventSite } from "./event-site";
import { Reflex } from "./reflex";

export default function Home() {
  const phone = process.env.POGAZONE_WHATSAPP?.trim() || process.env.PLAYFLOOR_WHATSAPP?.trim() || "918110057884";
  const whatsappNumber = /^[1-9][0-9]{6,14}$/.test(phone) ? phone : null;

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="mast" id="top">
      <div className="shell mast-inner">
        <a className="wordmark" href="#top" aria-label="Pogazone home"><Mark />pogazone</a>
        <nav aria-label="Main navigation"><a href="#games">Games</a><a href="#events">Events</a><a href="#reflex">Reflex test</a></nav>
        <a className="ticket ticket-small" href="#booking">Book an event <Symbol name="arrow" size={17} /></a>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="opening" aria-labelledby="opening-title">
        <div className="shell opening-grid">
          <h1 id="opening-title">Live event<br /> <span className="play-word">play</span></h1>
          <div className="hero-visual">
            <div className="hero-field"><Court /><span className="field-baseline" /></div>
            <Baton className="hero-drop" />
            <Image className="hero-person" src="/media/rally.webp" alt="Three players react in the middle of a game, one reaching for the dropping baton" fill sizes="(max-width: 720px) 100vw, 62vw" preload />
          </div>
          <div className="opening-brief">
            <p>Physical games that bring guests together at your event.</p>
            <div className="opening-actions">
              <a className="ticket" href="#booking">Plan your event <Symbol name="arrow" size={20} /></a>
              <a className="line-link" href="#games">Explore games <Symbol name="down" size={18} /></a>
            </div>
          </div>
        </div>
      </section>
      <Reflex />
      <EventSite phone={whatsappNumber} />
    </main>
    <footer className="end">
      <div className="shell end-inner">
        <a className="wordmark" href="#top" aria-label="Pogazone home"><Mark />pogazone</a>
        <p>AI-generated artwork illustrates the games and event settings.</p>
        <a className="line-link" href="#top">Back to top <span className="up"><Symbol name="down" size={18} /></span></a>
      </div>
    </footer>
  </>;
}
