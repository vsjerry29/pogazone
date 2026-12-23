import type { Metadata } from "next";
import { Lightbox } from "../editorial";
import { gamePhotos } from "../game-photos";
import { galleryItems, photos, verifiedEventGallery } from "../programme";
import { FinalEnquiry } from "../ui";

export const metadata: Metadata = {
  title: "Game & Event Setup Gallery",
  description: "Explore games and live stalls for events with Pogazone.",
  alternates: { canonical: "/gallery" },
  openGraph: { images: [photos.hero.src] },
};

export default function GalleryPage() {
  const included = new Set(galleryItems.map(item => item.photo.src));
  const gameExamples = Object.values(gamePhotos).flatMap(photo => photo && !included.has(photo.src) ? [{ name: photo.alt, photo }] : []);
  return <main id="main" tabIndex={-1}>
    <section className="wrap index-title"><h1>Game and event gallery</h1></section>
    {verifiedEventGallery.length > 0 && <section className="wrap gallery-index" aria-label="Pogazone events"><h2>From our events</h2><Lightbox items={verifiedEventGallery} /></section>}
    <section className="wrap gallery-index" aria-label="Games and live stalls"><h2>Games and live stalls</h2><Lightbox items={[...galleryItems, ...gameExamples]} /></section>
    <FinalEnquiry />
  </main>;
}
