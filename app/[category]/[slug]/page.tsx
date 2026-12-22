import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { groups, groupKeys, getOffering, isGroup, offerPath } from "../../offerings";
import { Breadcrumbs, OfferingPhoto, OfferGrid } from "../../offer-components";
import { OfferEnquiry } from "../../offer-enquiry";
import { pageMetadata, phone, whatsappLink } from "../../site-config";
import { JsonLd, offerSchema } from "../../schema";
import { Symbol } from "../../art";

type Props = { params: Promise<{ category: string; slug: string }> };
export function generateStaticParams() { return groupKeys.flatMap(category => groups[category].items.map(item => ({ category, slug: item.slug }))); }
export const dynamicParams = false;
async function resolve(params: Props["params"]) {
  const { category, slug } = await params;
  if (!isGroup(category)) notFound();
  const item = getOffering(category, slug);
  if (!item) notFound();
  return { category, item };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, item } = await resolve(params);
  const title = category === "machines" ? `${item.name} for Sale in India` : category === "games" ? `${item.name} Rental for Events in India` : category === "stalls" ? `${item.name} for Events in India` : `${item.name} in India`;
  return pageMetadata(title, item.summary, offerPath(category, item.slug), item.image?.src);
}
export default async function OfferingPage({ params }: Props) {
  const { category, item } = await resolve(params);
  const machine = category === "machines";
  const related = groups[category].items.filter(x => x.slug !== item.slug).slice(0, 3);
  return <main id="main" tabIndex={-1}>
    <JsonLd data={offerSchema(category, item)} />
    <section className="route-hero detail-hero"><div className="wrap">
      <Breadcrumbs group={category} item={item}/>
      <div className={`detail-grid ${item.image ? "" : "no-image"}`}>
        <div>
          {item.availability === "request" && <p className="request-label">Available on request — subject to confirmation</p>}
          <h1>{item.name}{machine ? " for sale" : ""}</h1><p>{item.summary}</p>
          <a className="strike dark-strike" href="#enquire">Request a quote <span><Symbol name="arrow"/></span></a>
        </div>
        <OfferingPhoto item={item} priority />
      </div>
    </div></section>
    <section className="commerce-section"><div className="wrap detail-information">
      <div><h2>{machine ? "Product information" : "The experience"}</h2><ul className="detail-list">{item.highlights.map(value => <li key={value}>{value}</li>)}</ul></div>
      <div><h2>{machine ? "Delivery across India" : "Event coverage"}</h2><p>We are based in Puducherry and accept enquiries across India. {machine ? "Share your delivery city and requirements so we can confirm the suitable machine model, dispatch and delivery options." : "Tell us your city, venue, date and guest count. We will confirm equipment or artist availability, travel, staffing and setup requirements before booking."}</p>
        {category === "machines" && <Link className="ink-link" href={offerPath("games", item.slug)}>Looking to rent instead? <Symbol name="arrow"/></Link>}
        {category === "games" && ["catch-the-baton","foosball"].includes(item.slug) && <Link className="ink-link" href={offerPath("machines", item.slug)}>Looking to buy instead? <Symbol name="arrow"/></Link>}
      </div>
    </div></section>
    <section className="booking" id="enquire"><div className="wrap booking-grid">
      <div className="booking-intro"><h2>Request a quote</h2><p>{machine ? "Tell us your location and quantity. We'll confirm available models and delivery." : "Tell us about your event and we'll confirm what can be arranged."}</p>{phone && <a className="ink-link" target="_blank" rel="noreferrer" href={whatsappLink(phone, `Hi Pogazone, I'd like to enquire about ${item.name}.`)}><Symbol name="whatsapp" /> Chat on WhatsApp</a>}</div>
      <OfferEnquiry group={category} name={item.name} phone={phone}/>
    </div></section>
    {related.length > 0 && <section className="commerce-section"><div className="wrap"><div className="section-heading"><h2>Explore more</h2><Link className="ink-link" href={offerPath(category)}>View all {groups[category].name.toLowerCase()} <Symbol name="arrow"/></Link></div><OfferGrid group={category} items={related}/></div></section>}
  </main>;
}
