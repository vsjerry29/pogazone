import Image from "next/image";
import Link from "next/link";
import { Symbol } from "./art";
import { occasions, services, type Photo } from "./programme";
import { socialProfiles, whatsapp, whatsappDisplay, whatsappLink } from "./site-config";

export function Wordmark() {
  return <Link className="wordmark" href="/" aria-label="Pogazone home"><Image src="/media/pogazone-wordmark-alpha.webp" width={960} height={209} alt="" loading="eager" unoptimized /></Link>;
}

export function Picture({ photo, sizes = "(max-width: 740px) 100vw, 50vw", preload = false, className = "" }: { photo: Photo; sizes?: string; preload?: boolean; className?: string }) {
  return <div className={"picture " + className}><Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={preload} style={{ objectPosition: photo.position }} /></div>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="ink-link" href={href}>{children}<span><Symbol name="arrow" size={18} /></span></Link>;
}

export function FinalEnquiry() {
  return <section className="final-enquiry"><div className="wrap final-grid"><h2>Bring play to<br />your next event.</h2><div><p>Tell us where and when. We’ll confirm which experiences are available for your event.</p><Link href="/#booking" className="fold">Start an enquiry <Symbol name="arrow" size={20} /></Link></div><svg className="field-mark" viewBox="0 0 200 190" fill="none" aria-hidden="true"><path d="M0 136h200M57 0v190M200 136a82 82 0 1 0-82 82" stroke="currentColor"/><circle cx="118" cy="136" r="53" stroke="currentColor"/></svg></div></section>;
}

export function Footer() {
  return <footer className="site-footer"><div className="wrap footer-grid">
    <div><Wordmark /><p>Games and live stalls for events across India.</p></div>
    <nav aria-label="Services"><strong>Services</strong>{services.map(service => <Link key={service.id} href={"/" + service.id}>{service.name}</Link>)}</nav>
    <nav aria-label="Explore Pogazone"><strong>Explore</strong><Link href="/events">Events</Link><Link href="/gallery">Gallery</Link><Link href="/#about">About Pogazone</Link><Link href="/#faq">FAQs</Link><Link href="/play">Interactive demos</Link></nav>
    <nav aria-label="Contact Pogazone"><strong>Contact</strong>
      {whatsapp && <a href={whatsappLink("Hello Pogazone! I’d like to enquire about an event.")!} target="_blank" rel="noopener noreferrer">WhatsApp {whatsappDisplay}</a>}
      <Link href="/#agency-partnerships">Agency partnerships</Link><Link href="/#booking">Enquire</Link>
      {socialProfiles.map(profile => <a key={profile.name} href={profile.href} target="_blank" rel="noopener noreferrer">{profile.name}</a>)}
    </nav>
  </div><div className="wrap footer-legal"><span>© {new Date().getFullYear()} Pogazone</span><Link href="/privacy">Privacy policy</Link></div></footer>;
}

export function OccasionPanels({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return <div className="occasion-panels">{occasions.map(event => <article key={event.id}>
    <Link href={"/events/" + event.id} className="occasion-panel">
      <div className="occasion-image" aria-hidden="true"><div><Picture photo={event.photo} sizes="(max-width: 740px) 94vw, (max-width: 1000px) 50vw, 56vw" /></div></div>
      <div className="occasion-caption"><Heading>{event.name}</Heading><p>{event.copy}</p></div>
    </Link>
  </article>)}</div>;
}
