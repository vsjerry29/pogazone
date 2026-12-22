import Image from "next/image";
import Link from "next/link";
import { Symbol } from "./art";
import { groups, offerPath, type Group, type Offering } from "./offerings";

export function OfferingPhoto({ item, priority = false }: { item: Offering; priority?: boolean }) {
  if (!item.image) return null;
  return <figure className="offer-figure">
    <div className="offer-image"><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1020px) 50vw, 40vw" preload={priority} /></div>
    <figcaption>Example setup — actual equipment and finish confirmed on enquiry.</figcaption>
  </figure>;
}

export function OfferCard({ group, item }: { group: Group; item: Offering }) {
  return <article className="offer-card">
    {item.image && <Link href={offerPath(group, item.slug)} aria-label={`Explore ${item.name}`}><div className="offer-image"><Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1020px) 50vw, 33vw" /></div><span className="card-photo-caption">Example setup</span></Link>}
    <div className="offer-card-copy">
      {item.availability === "request" && <span className="request-label">On request</span>}
      <h3><Link href={offerPath(group, item.slug)}>{item.name}</Link></h3>
      <p>{item.summary}</p>
      <Link className="ink-link" href={offerPath(group, item.slug)}>View details <Symbol name="arrow" size={16} /></Link>
    </div>
  </article>;
}

export function OfferGrid({ group, items }: { group: Group; items: readonly Offering[] }) {
  return <div className={`offer-grid ${group === "machines" ? "machine-grid" : ""}`}>{items.map(item => <OfferCard key={item.slug} group={group} item={item} />)}</div>;
}
export function Breadcrumbs({ group, item }: { group: Group; item?: Offering }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span>{item ? <><Link href={offerPath(group)}>{groups[group].name}</Link><span aria-hidden="true">/</span><span aria-current="page">{item.name}</span></> : <span aria-current="page">{groups[group].name}</span>}</nav>;
}

export function HomeOfferings() {
  return <>
    <section className="commerce-section paper-section" id="machines">
      <div className="wrap">
        <div className="section-heading"><div><h2>Machines for sale</h2><p>Bring the games to your own venue. Enquire about models and delivery across India.</p></div><Link className="strike dark-strike" href="/machines">Explore machines <span><Symbol name="arrow" /></span></Link></div>
        <OfferGrid group="machines" items={groups.machines.items}/>
      </div>
    </section>
    <section className="commerce-section live-section" id="stalls">
      <div className="wrap">
        <div className="section-heading"><div><h2>Live stalls</h2><p>Interactive experiences and personalised keepsakes designed around your event.</p></div><Link className="strike" href="/stalls">All live stalls <span><Symbol name="arrow" /></span></Link></div>
        <OfferGrid group="stalls" items={groups.stalls.items.slice(0, 6)} />
      </div>
    </section>
  </>;
}
