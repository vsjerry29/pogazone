import Link from "next/link";
import { Lightbox } from "./editorial";
import { galleryItems, machines, occasions, verifiedEventGallery } from "./programme";
import { Picture } from "./ui";

const eventIds = ["corporate-events", "weddings", "college-festivals", "birthdays", "exhibitions", "private-celebrations"];
const eventImageAlts: Record<string, string> = {
  "corporate-events": "Colleagues playing foosball at an outdoor team gathering",
  weddings: "Wedding guests gathering around a mehendi artist",
  "college-festivals": "Students trying a baton challenge under festival canopies",
  birthdays: "Guests playing giant Jenga at a birthday gathering",
  exhibitions: "Visitors trying an interactive activity at an exhibition",
  "private-celebrations": "Friends playing a tabletop game at a courtyard party",
};

export function HomeEvents() {
  return <section className="home-events home-section" id="events" aria-labelledby="home-events-heading">
    <div className="home-container">
      <div className="home-section-head"><h2 id="home-events-heading">For every occasion.</h2><Link className="home-text-action" href="/events">Explore events</Link></div>
      <div className="home-event-panels">{eventIds.map(id => {
        const event = occasions.find(item => item.id === id)!;
        return <Link key={id} href={"/events/" + id} className="home-event-panel">
          <div className="home-event-image"><Picture photo={{ src: "/media/home-events/" + id + ".webp", alt: eventImageAlts[id] }} sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 17vw" /></div>
          <h3>{event.name === "Private celebrations" ? "Private events" : event.name}</h3>
        </Link>;
      })}</div>
      <p className="home-image-note">Illustrative imagery</p>
    </div>
  </section>;
}

export function HomeMachines() {
  return <section className="home-machines home-section" id="puck" aria-labelledby="home-machines-heading">
    <div className="home-container home-machine-layout">
      <div className="home-machine-heading"><h2 id="home-machines-heading">Machine<br />sales.</h2><Link className="home-text-action" href="/machine-sales">Explore machines</Link></div>
      {machines.map(machine => <article className="home-machine" key={machine.id}>
        <Link className="home-machine-image" href={"/machine-sales/" + machine.id} aria-label={"View " + machine.name + " machine details"}><Picture photo={machine.photo} sizes="(max-width: 740px) 90vw, 35vw" /></Link>
        <h3><Link href={"/machine-sales/" + machine.id}>{machine.name === "Foosball" ? "Foosball table" : machine.name + " machine"}</Link></h3>
        <Link className="home-text-action" href={"/machine-sales/" + machine.id + "#enquire"}>Request a quote<span className="sr-only"> for {machine.name}</span></Link>
      </article>)}
      <p className="home-machine-note">Illustrative machine images. Ask for current photos and specifications.</p>
    </div>
  </section>;
}

export function HomeGallery() {
  const items = verifiedEventGallery.length ? verifiedEventGallery : galleryItems;
  return <section className="home-gallery-section home-section" id="gallery" aria-labelledby="home-gallery-heading">
    <div className="home-container">
      <div className="home-section-head"><h2 id="home-gallery-heading">The gallery.</h2><Link className="home-text-action" href="/gallery">Open gallery</Link></div>
      <Lightbox items={items} />
      <p className="home-image-note">{verifiedEventGallery.length ? "Photographs from Pogazone events." : "Illustrative examples of games and live stalls."}</p>
    </div>
  </section>;
}
