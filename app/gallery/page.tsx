import Image from "next/image";
import Link from "next/link";
import { gamePhotos } from "../game-photos";
import { pageMetadata } from "../site-config";

export const metadata = pageMetadata("Game & Event Setup Gallery", "Explore illustrative Pogazone game setups and visual references. Ask for current machine and event photographs when you enquire.", "/gallery");
export default function GalleryPage() {
  return <main id="main" tabIndex={-1}>
    <section className="route-hero"><div className="wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Gallery</span></nav><h1>Game gallery</h1><p>Explore example game setups. These are illustrations, not photographs of confirmed stock or completed customer events.</p></div></section>
    <section className="commerce-section"><div className="wrap offer-grid">{Object.entries(gamePhotos).map(([id, image]) => <figure key={id} className="offer-figure"><div className="offer-image"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 680px) 100vw, 33vw"/></div><figcaption>{image.alt}</figcaption></figure>)}</div></section>
  </main>;
}
