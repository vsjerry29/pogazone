import Image from "next/image";
import Link from "next/link";
import { PrintTrails, Symbol } from "./art";
import { EventSite } from "./event-site";
import { HomeOfferings } from "./offer-components";
import { pageMetadata, phone } from "./site-config";

export const metadata = { ...pageMetadata("Game Machines & Event Entertainment in India", "Pogazone offers Catch the Baton and foosball machines, event game rentals, live fridge magnet and mehendi stalls. Enquire for events and delivery across India.", "/"), title: { absolute: "Game Machines & Event Entertainment in India | Pogazone" } };
export default function Home() {
  return <main id="main" tabIndex={-1}>
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap poster">
        <h1 id="hero-title" className="expanded-hero-title">Game machines &amp; events</h1>
        <div className="hero-stage">
          <PrintTrails />
          <div className="hero-cutout"><Image src="/media/press-hero.webp" alt="Halftone illustration of two players reaching for a tabletop puck" fill sizes="(max-width: 680px) 100vw, 73vw" preload /></div>
          <div className="hero-message">
            <p>Game machines, event entertainment and live experiences across India.</p>
            <Link className="strike dark-strike" href="/machines">View machines <span><Symbol name="arrow" size={19} /></span></Link>
            <Link className="strike dark-strike" href="#games">Book event games <span><Symbol name="down" size={19} /></span></Link>
          </div>
        </div>
      </div>
    </section>
    <HomeOfferings />
    <EventSite phone={phone} />
  </main>;
}
