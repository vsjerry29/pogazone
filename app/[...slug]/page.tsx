import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Symbol } from "../art";
import { Catalogue, Lightbox } from "../editorial";
import { AddExperience, PlanOccasion, WhatsAppAction } from "../planning";
import { OfferEnquiry } from "../offer-enquiry";
import { availabilityLabel, experienceUrl, experiences, featuredExperience, legacyRoutes, machines, occasions, photos, publishedMachine, recommendedFor, routePaths, services, type Experience, type Photo } from "../programme";
import { JsonLd, programmeSchema } from "../schema";
import { whatsapp, whatsappLink } from "../site-config";
import { FinalEnquiry, OccasionPanels, Picture, TextLink } from "../ui";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [...routePaths.filter(path => !["/", "/play", "/gallery", "/privacy"].includes(path)), ...legacyRoutes.keys()].map(path => ({ slug: path.slice(1).split("/") }));
}

function read(slug: string[]) {
  const target = legacyRoutes.get("/" + slug.join("/"));
  if (target) permanentRedirect(target);
  const [section, id] = slug;
  if (slug.length > 2) return notFound();
  const service = services.find(item => item.id === section);
  if (!id) {
    if (section === "events") return { title: "Events", copy: "Games and live stalls for different crowds, spaces and occasions.", parent: "/", photo: occasions[0].photo };
    if (service) return { title: service.name, copy: service.copy, parent: "/", photo: service.photo };
  }
  const machine = section === "machine-sales" && machines.find(item => item.id === id);
  if (machine) return { title: machine.name, copy: machine.copy, parent: "/machine-sales", machine, photo: machine.photo };
  const occasion = section === "events" && occasions.find(item => item.id === id);
  if (occasion) return { title: occasion.name, copy: occasion.copy, parent: "/events", occasion, photo: occasion.photo };
  const experience = experiences.find(item => item.service === section && item.id === id);
  if (experience) return { title: experience.name, copy: experience.copy, parent: "/" + section, experience, photo: experience.photo };
  return notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = read(slug);
  const title = page.machine ? page.title + " Machine Sales & Rental" : page.experience ? page.experience.seoTitle ?? page.title + " for Events in India" : page.title;
  const description = page.copy + " Enquire with Pogazone for availability in India.";
  const url = "/" + slug.join("/");
  const images = [(page.photo ?? photos.hero).src];
  return { title, description, ...(page.experience?.events ? { keywords: [page.title, "event entertainment India", ...page.experience.events] } : {}), alternates: { canonical: url }, openGraph: { title, description, url, siteName: "Pogazone", locale: "en_IN", images }, twitter: { card: "summary_large_image", title, description, images } };
}

const parentLabel = (href: string) => href === "/events" ? "Events" : services.find(service => "/" + service.id === href)?.name ?? "Home";

function Bread({ href }: { href: string }) {
  const label = parentLabel(href);
  return <Link className="breadcrumb" href={href}><Symbol name="arrow" size={16} />{label}</Link>;
}

function Recommendations({ items, title }: { items: Experience[]; title: string }) {
  return <section className="recommendations wrap"><h2>{title}</h2><ul>{items.map(item => <li key={item.id}><Link className={item.photo ? undefined : "recommendation-text"} href={experienceUrl(item)}>{item.photo && <Picture photo={item.photo} sizes="(max-width: 740px) 85px, 150px" />}<span>{item.name}</span><Symbol name="arrow" /></Link><AddExperience id={item.id} compact /></li>)}</ul></section>;
}

function DetailPlate({ title, copy, photo, parent, children, theme }: { title: string; copy: string; photo?: Photo; parent: string; children: React.ReactNode; theme: string }) {
  return <section className={"detail-plate " + theme}><div className={"wrap detail-grid" + (photo ? "" : " detail-text-only")}><div><Bread href={parent} /><h1>{title}</h1><p>{copy}</p>{children}</div>{photo && <figure><Picture photo={photo} preload /><figcaption>Illustrative imagery</figcaption></figure>}</div></section>;
}

function Quote({ title, machine }: { title: string; machine: boolean }) {
  if (machine) return <section className="quote-section" id="enquire"><div className="wrap machine-quote-layout">
    <div><h2>Request a quote</h2><p>Choose a purchase or event rental enquiry. We’ll confirm the model, availability and terms.</p></div>
    <div className="machine-quote-forms">
      <section id="purchase"><h3>Purchase enquiry</h3><OfferEnquiry machine name={title} phone={whatsapp} intent="purchase" /></section>
      <section id="rental"><h3>Rental enquiry</h3><OfferEnquiry machine name={title} phone={whatsapp} intent="rental" /></section>
    </div>
  </div></section>;
  return <section className="quote-section" id="enquire"><div className="wrap quote-grid"><div><h2>Request a quote</h2><p>{machine ? "Share your delivery city and quantity." : "Share your venue and requirements."}</p></div><OfferEnquiry machine={machine} name={title} phone={whatsapp} /></div></section>;
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const page = read(slug);
  const { title, copy, photo, parent, machine, occasion, experience } = page;
  const section = slug[0];
  const structuredData = programmeSchema("/" + slug.join("/"), title, copy, parent, parentLabel(parent), machine ? "Product" : experience || occasion ? "Service" : "WebPage", experience);
  return <main id="main" className="inner-page" tabIndex={-1}>
    <JsonLd data={structuredData} />
    {machine ? <>
      <section className="product-page wrap"><Bread href={parent} /><div className="product-grid">
        <div><h1>{title}</h1><p>{copy}</p><div className="product-actions"><Link className="fold" href="#purchase">Request purchase quote <Symbol name="arrow" size={19} /></Link><Link className="ink-link" href="#rental">Enquire to rent</Link></div></div>
        <Lightbox product items={[{ name: machine.photoVerified ? "Machine photograph" : "Illustrative machine concept", photo: machine.photo }, { name: "Illustrative example in play", photo: featuredExperience(machine.game).photo }]} />
      </div><p className="photo-note">{machine.photoVerified ? "Example in play is illustrative." : "Illustrative imagery. Ask for photos of the current machine and its verified specifications."}</p></section>
      <section className="wrap product-notes"><h2>Machine details</h2><dl><div><dt>How it plays</dt><dd>{machine.operation}</dd></div>
        {machine.verifiedSpecifications?.length ? machine.verifiedSpecifications.map(spec => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>) :
          <div><dt>Specifications to confirm</dt><dd><ul>{publishedMachine(machine.id)?.highlights.map(line => <li key={line}>{line}</li>)}</ul></dd></div>}
      </dl><TextLink href="#purchase">Request purchase quote</TextLink></section>
    </> : occasion ? <>
      <DetailPlate {...{ title, copy, photo, parent }} theme={(["weddings", "birthdays", "private-celebrations"].includes(occasion.id) ? "occasion-warm " : "occasion-green ") + "occasion-" + occasion.id}><PlanOccasion id={occasion.id} /></DetailPlate>
      <section className="wrap occasion-plan"><h2>Plan the space</h2><p>{occasion.advice}</p></section>
      <Recommendations items={recommendedFor(occasion)} title="Suggested experiences" />
    </> : experience ? <>
      <DetailPlate {...{ title, copy, photo, parent }} theme={experience.service === "live-stalls" ? "occasion-green" : "occasion-warm"}><div className="action-row"><Link className="fold" href="#enquire">Request a quote <Symbol name="arrow" size={19} /></Link><WhatsAppAction secondary kind="experience" href={whatsappLink("Hello Pogazone! I’d like to enquire about " + title + " for an event in India. Please confirm availability.")}>WhatsApp enquiry</WhatsAppAction><AddExperience secondary id={experience.id} /><TextLink href="/#booking">Open event planner</TextLink></div></DetailPlate>
      <section className="wrap occasion-plan"><h2>What to expect</h2><div>{experience.instructions ? <p>{experience.instructions}</p> : experience.detail && <p>{experience.detail}</p>}{experience.highlights && !experience.instructions && <ul>{experience.highlights.map(line => <li key={line}>{line}</li>)}</ul>}{experience.events && <p>Suitable for {experience.events.join(", ").toLowerCase()}.</p>}<p>{availabilityLabel(experience)}. Availability is confirmed for your event date.</p></div></section>
      <Recommendations items={experiences.filter(item => item.service === experience.service && item.id !== experience.id).slice(0, 3)} title="More experiences" />
    </> : <>
      <section className="index-title wrap"><h1>{title}</h1><p>{copy}</p>
        {section === "machine-sales" ? <Link className="fold" href="#enquire">Request a machine quote <Symbol name="arrow" size={19} /></Link>
          : section === "game-rentals" || section === "live-stalls" ? <Link className="fold" href="/#booking">Plan an event <Symbol name="arrow" size={19} /></Link> : null}
      </section>
      {section === "machine-sales" ? <section className="wrap machine-index" aria-label="Machines for sale"><div className="machine-spread">{machines.map(item => <article key={item.id}><Link className="photo-crop" href={"/machine-sales/" + item.id} aria-label={item.name}><Picture photo={item.photo} /></Link><div className="machine-row"><h2>{item.name}</h2><Link className="disc" aria-label={"Details about " + item.name} href={"/machine-sales/" + item.id}><Symbol name="arrow" /></Link></div><p>{item.copy}</p></article>)}</div><p className="photo-note">Illustrative machine images. Ask for current photos and specifications.</p></section>
        : section === "events" ? <section className="wrap all-occasions" aria-label="Types of events"><OccasionPanels heading="h2" /><p className="photo-note">Illustrative imagery</p></section>
          : <section className="wrap catalogue-section" aria-label={title + " catalogue"}><Catalogue items={experiences.filter(item => item.service === section)} /></section>}
    </>}
    {(machine || occasion || experience || section === "machine-sales") && <Quote title={title} machine={Boolean(machine) || section === "machine-sales"} />}
    <section className="wrap related-services" aria-label="Explore other services"><h2>Explore services</h2><div>{services.filter(service => service.id !== section).map(service => <TextLink key={service.id} href={"/" + service.id}>{service.name}</TextLink>)}<TextLink href="/events">Events</TextLink></div></section>
    <FinalEnquiry />
  </main>;
}
