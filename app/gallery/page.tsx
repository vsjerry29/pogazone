import type { Metadata } from "next";
import { Lightbox } from "../editorial";
import { gamePhotos } from "../game-photos";
import { galleryItems, photos } from "../programme";
import { FinalEnquiry } from "../ui";

export const metadata: Metadata = {
  title: "Game & Event Setup Gallery",
  description: "Explore illustrative game setups and live event experiences from Pogazone.",
  alternates: { canonical: "/gallery" },
  openGraph: { images: [photos.hero.src] },
};

export default function GalleryPage() {
  const included = new Set(galleryItems.map(item => item.photo.src));
  const gameExamples = Object.values(gamePhotos).flatMap(photo => photo && !included.has(photo.src) ? [{ name: photo.alt, photo }] : []);
  return <main id="main" tabIndex={-1}>
    <section className="wrap index-title"><h1>Game and event gallery</h1><p>Illustrative examples of games and live stalls.</p></section>
    <section className="wrap gallery-index" aria-label="Gallery"><Lightbox items={[...galleryItems, ...gameExamples]} /></section>
    <FinalEnquiry />
  </main>;
}
