import Link from "next/link";
import { Mark, Symbol } from "./art";
import { phone, whatsappLink } from "./site-config";

export function SiteHeader() {
  return <header className="mast" id="top">
    <div className="wrap mast-grid expanded-mast">
      <Link className="brand" href="/" aria-label="Pogazone home"><Mark />pogazone</Link>
      <nav aria-label="Main navigation">
        <Link href="/machines">Machines</Link>
        <Link href="/games">Games</Link>
        <Link href="/stalls">Live stalls</Link>
        <Link href="/events">Events</Link>
        <Link href="/#puck">Play</Link>
        <Link href="/gallery">Gallery</Link>
      </nav>
      <Link className="strike mast-action" href="/#booking">Enquire <span><Symbol name="arrow" size={18} /></span></Link>
    </div>
  </header>;
}
export function SiteFooter() {
  return <footer className="footer">
    <div className="wrap expanded-footer">
      <div><Link className="brand" href="/" aria-label="Pogazone home"><Mark />pogazone</Link><p>Game machines, event rentals &amp; live experiences. Based in Puducherry, serving enquiries across India.</p></div>
      <nav aria-label="Footer navigation">
        <Link href="/machines">Machine sales</Link><Link href="/games">Game rentals</Link><Link href="/stalls">Live stalls</Link><Link href="/events">Events</Link><Link href="/gallery">Gallery</Link><Link href="/#booking">Contact</Link>
      </nav>
      <div>{phone && <a className="ink-link" target="_blank" rel="noreferrer" href={whatsappLink(phone, "Hi Pogazone, I'd like to enquire.")}><Symbol name="whatsapp" /> WhatsApp us</a>}<p>Illustrations show example setups. Specific products, delivery and event availability are confirmed on enquiry.</p></div>
    </div>
  </footer>;
}
