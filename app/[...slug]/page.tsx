import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Symbol } from "../art";
import { Catalogue, Lightbox, RouteMotion } from "../editorial";
import { AddExperience, PlanOccasion, WhatsAppAction } from "../planning";
import { availabilityLabel, experienceUrl, experiences, getExperience, machines, occasions, routePaths, services, type Experience, type Photo } from "../programme";
import { siteUrl, whatsappLink } from "../site-config";
import { FinalEnquiry, OccasionPanels, Picture, TextLink } from "../ui";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return routePaths.filter(path => path !== "/" && path !== "/play").map(path => ({ slug: path.slice(1).split("/") }));
}

function read(slug: string[]) {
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
  const title = page.machine ? page.title + " Machine Sales & Rental" : page.title;
  const description = page.copy + " Enquire with Pogazone for availability in India.";
  return { title, description, alternates: { canonical: "/" + slug.join("/") }, openGraph: { title, description, images: [page.photo.src] } };
}

function Bread({ href }: { href: string }) {
  const label = href === "/events" ? "Events" : services.find(service => "/" + service.id === href)?.name ?? "Home";
  return <Link className="breadcrumb" href={href}><Symbol name="arrow" size={16} />{label}</Link>;
}

function Recommendations({ items, title }: { items: Experience[]; title: string }) {
  return <section className="recommendations wrap"><h2>{title}</h2><ul>{items.map(item => <li key={item.id}><Link href={experienceUrl(item)}><Picture photo={item.photo} sizes="(max-width: 740px) 85px, 150px" /><span>{item.name}</span><Symbol name="arrow" /></Link><AddExperience id={item.id} compact /></li>)}</ul></section>;
}

function DetailPlate({ title, copy, photo, parent, children, theme }: { title: string; copy: string; photo: Photo; parent: string; children: React.ReactNode; theme: string }) {
  return <section className={"detail-plate " + theme}><div className="wrap detail-grid"><div><Bread href={parent} /><h1>{title}</h1><p>{copy}</p>{children}</div><figure><Picture photo={photo} preload /><figcaption>Illustrative imagery</figcaption></figure></div></section>;
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const page = read(slug);
  const { title, copy, photo, parent, machine, occasion, experience } = page;
  const section = slug[0];
  const structuredData = { "@context": "https://schema.org", "@type": "WebPage", name: title, description: copy, url: siteUrl + "/" + slug.join("/") };
  return <main id="main" className="inner-page" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    {machine ? <>
      <section className="product-page wrap"><Bread href={parent} /><div className="product-grid">
        <div><h1>{title}</h1><p>{copy}</p><div className="product-actions"><WhatsAppAction kind="machine_purchase" href={whatsappLink("Hello Pogazone! I’m interested in buying " + title + ". Please share current photos, specifications and purchase availability.")}>Enquire to purchase</WhatsAppAction><WhatsAppAction kind="machine_rental" href={whatsappLink("Hello Pogazone! I’m interested in renting " + title + ". Please let me know what event information you need to confirm availability.")}>Enquire to rent</WhatsAppAction></div></div>
        <Lightbox product items={[{ name: "Full machine concept", photo }, { name: "Example in play", photo: getExperience(machine.game).photo }]} />
      </div><p className="photo-note">Illustrative imagery. Ask for photos of the current machine and its verified specifications.</p></section>
      <section className="wrap product-notes"><h2>Machine details</h2><dl><div><dt>How it plays</dt><dd>{machine.operation}</dd></div><div><dt>Specifications</dt><dd>Request current dimensions, setup requirements and available finishes before purchase or rental.</dd></div></dl></section>
    </> : occasion ? <>
      <DetailPlate {...{ title, copy, photo, parent }} theme={(["weddings", "birthdays", "private-celebrations"].includes(occasion.id) ? "occasion-warm " : "occasion-green ") + "occasion-" + occasion.id}><PlanOccasion id={occasion.id} /></DetailPlate>
      <section className="wrap occasion-plan"><h2>Plan the space</h2><p>{occasion.advice}</p></section>
      <Recommendations items={occasion.picks.map(getExperience)} title="Suggested experiences" />
    </> : experience ? <>
      <DetailPlate {...{ title, copy, photo, parent }} theme={experience.service === "live-stalls" ? "occasion-green" : "occasion-warm"}><div className="action-row"><AddExperience id={experience.id} /><TextLink href="/#booking">Open event planner</TextLink></div></DetailPlate>
      <section className="wrap occasion-plan"><h2>What to expect</h2><div><p>{experience.detail}</p><p>{availabilityLabel(experience)}. Availability is confirmed for your event date.</p></div></section>
      <Recommendations items={experiences.filter(item => item.service === experience.service && item.id !== experience.id).slice(0, 3)} title="More experiences" />
    </> : <>
      <section className="index-title wrap"><h1>{title}</h1><p>{copy}</p></section>
      {section === "machine-sales" ? <section className="wrap machine-index" aria-label="Machines for sale"><div className="machine-spread">{machines.map(item => <article key={item.id}><Link className="photo-crop" href={"/machine-sales/" + item.id} aria-label={item.name}><Picture photo={item.photo} /></Link><div className="machine-row"><h2>{item.name}</h2><Link className="disc" aria-label={"Details about " + item.name} href={"/machine-sales/" + item.id}><Symbol name="arrow" /></Link></div><p>{item.copy}</p></article>)}</div><p className="photo-note">Illustrative machine images. Ask for current photos and specifications.</p></section>
        : section === "events" ? <section className="wrap all-occasions" aria-label="Types of events"><RouteMotion /><OccasionPanels heading="h2" /><p className="photo-note">Illustrative imagery</p></section>
          : <section className="wrap catalogue-section" aria-label={title + " catalogue"}><Catalogue items={experiences.filter(item => item.service === section)} /></section>}
    </>}
    <FinalEnquiry />
  </main>;
}
