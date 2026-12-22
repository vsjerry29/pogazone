import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { groups, groupKeys, isGroup, offerPath } from "../offerings";
import { OfferGrid, Breadcrumbs } from "../offer-components";
import { pageMetadata, phone, whatsappLink } from "../site-config";
import { JsonLd, breadcrumb } from "../schema";
import { Symbol } from "../art";

type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() { return groupKeys.map(category => ({ category })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isGroup(category)) notFound();
  const group = groups[category];
  return pageMetadata(category === "stalls" ? "Live Event Stalls in India" : category === "events" ? "Event Entertainment in India" : group.heading, group.description, offerPath(category));
}
export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isGroup(category)) notFound();
  const group = groups[category];
  return <main id="main" tabIndex={-1}>
    <JsonLd data={{ "@context": "https://schema.org", ...breadcrumb(category) }} />
    <section className="route-hero"><div className="wrap"><Breadcrumbs group={category} /><h1>{group.heading}</h1><p>{group.description}</p></div></section>
    <section className="commerce-section"><div className="wrap">
      <OfferGrid group={category} items={group.items}/>
      <p className="coverage-note">Based in Puducherry. We accept enquiries from across India. Photos depict example setups; items marked on request require sourcing and availability confirmation.</p>
    </div></section>
    <section className="route-cta"><div className="wrap"><h2>Let's plan it.</h2><p>{category === "machines" ? "Share your preferred machine, quantity and delivery city." : "Share the date, venue, guest count and activities you want."}</p>{category === "machines" && phone ? <a className="strike dark-strike" target="_blank" rel="noreferrer" href={whatsappLink(phone, "Hi Pogazone, I would like to enquire about game machine sales.")}>Enquire about machines <span><Symbol name="whatsapp" /></span></a> : <Link className="strike dark-strike" href={category === "machines" ? "/machines/foosball#enquire" : "/#booking"}>{category === "machines" ? "Prepare a machine enquiry" : "Plan your event"} <span><Symbol name="arrow" /></span></Link>}</div></section>
  </main>;
}
