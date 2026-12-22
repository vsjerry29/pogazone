import Image from "next/image";
import type { CSSProperties } from "react";

export type PlaygroundKind = "foosball" | "magnet" | "baton";

export const magnetDesigns = [
  { src: "/media/editorial-play.webp", name: "Game night" },
  { src: "/media/editorial-courtyard.webp", name: "Courtyard" },
  { src: "/media/editorial-social.webp", name: "Social table" },
];

export const batonPositions = [[237, 90], [353, 101], [463, 107], [570, 111], [669, 115], [763, 119]] as const;

export function BatonArt({ falling = false, selected = 0 }: { falling?: boolean; selected?: number }) {
  return <span className="pg-baton-art" data-falling={falling} aria-hidden="true">
    <Image src="/media/hero/baton-empty-frame.webp" alt="" width={997} height={860} sizes="(max-width: 740px) 80vw, 30vw" />
    {batonPositions.map(([x, y], index) => <span key={x} className="pg-baton-piece" data-selected={selected === index}
      style={{ "--bx": `${x / 997 * 100}%`, "--by": `${y / 860 * 100}%` } as CSSProperties}>
      <Image src="/media/hero/baton-sprite.webp" alt="" width={26} height={194} unoptimized />
    </span>)}
  </span>;
}

export function MagnetArt({ design = 0, flipped = false, angle = 0 }: { design?: number; flipped?: boolean; angle?: number }) {
  return <span className="pg-magnet-art" aria-hidden="true" style={{ transform: `rotate(${angle}deg)` }}>
    <span className="pg-magnet-turn" data-flipped={flipped}>
      <span className="pg-magnet-front"><Image src={magnetDesigns[design].src} alt="" width={400} height={350} sizes="(max-width: 740px) 48vw, 16vw" /><span>Our event</span></span>
      <span className="pg-magnet-back"><i /></span>
    </span>
  </span>;
}

export function FoosArt() {
  return <span className="pg-foos-scene" aria-hidden="true">
    <Image className="pg-foos-art" src="/media/hero/foosball-cutout.webp" alt="" width={978} height={749} sizes="(max-width: 1000px) 88vw, 46vw" priority />
  </span>;
}

export function MagnetFan() {
  return <span className="pg-magnet-fan" aria-hidden="true">
    {[1, 0, 2].map(design => <span className={`pg-fan-leaf pg-fan-${design}`} key={design}><MagnetArt design={design} /></span>)}
  </span>;
}
