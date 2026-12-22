"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Link from "next/link";
import { Symbol } from "./art";
import { FoosBall } from "./foos-ball";
import { BatonArt, FoosArt, MagnetFan, batonPositions } from "./playground-art";
import "./playground.css";

const entries = [
  { kind: "foosball", category: "Games", href: "/game-rentals/foosball", categoryHref: "/game-rentals", link: "Game rentals", action: "Explore foosball" },
  { kind: "magnet", category: "Live stalls", href: "/live-stalls/fridge-magnets", categoryHref: "/live-stalls", link: "Live stalls", action: "Explore fridge magnets" },
  { kind: "baton", category: "Machines", href: "/machine-sales/catch-the-baton", categoryHref: "/machine-sales", link: "Machine sales", action: "Explore Catch the Baton" },
] as const;

function HeroActions() {
  function attract(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pull-x", `${(event.clientX - rect.left - rect.width / 2) / rect.width * 8}px`);
    event.currentTarget.style.setProperty("--pull-y", `${(event.clientY - rect.top - rect.height / 2) / rect.height * 6}px`);
  }
  function rest(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.removeProperty("--pull-x");
    event.currentTarget.style.removeProperty("--pull-y");
  }
  return <div className="pg-convert pg-convert-bottom"><div className="pg-actions">
    <Link className="fold pg-magnetic" href="#booking" onPointerMove={attract} onPointerLeave={rest}><span>Build your event <Symbol name="arrow" size={20} /></span></Link>
    <Link className="ink-link" href="/machine-sales">Explore machines <Symbol name="arrow" size={18} /></Link>
  </div></div>;
}

export function PlaygroundHero() {
  const [active, setActive] = useState(0);
  const [previewBaton, setPreviewBaton] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % entries.length : event.key === "ArrowLeft" ? (index + entries.length - 1) % entries.length : event.key === "Home" ? 0 : event.key === "End" ? entries.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault(); setDirection(next > index ? 1 : -1); setActive(next); tabs.current[next]?.focus();
  }
  function tilt(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--tilt-x", `${-(event.clientY - rect.top - rect.height / 2) / rect.height * 9}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(event.clientX - rect.left - rect.width / 2) / rect.width * 12}deg`);
    event.currentTarget.style.setProperty("--shadow-x", `${9 + (event.clientX - rect.left - rect.width / 2) / rect.width * 9}px`);
    event.currentTarget.style.setProperty("--shadow-y", `${13 + (event.clientY - rect.top - rect.height / 2) / rect.height * 7}px`);
  }
  function untilt(event: PointerEvent<HTMLAnchorElement>) {
    for (const name of ["--tilt-x", "--tilt-y", "--shadow-x", "--shadow-y"]) event.currentTarget.style.removeProperty(name);
  }
  function preview(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.querySelector(".pg-baton-art")?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width * 997;
    const y = (event.clientY - rect.top) / rect.height * 860;
    const index = batonPositions.findIndex(([bx, by]) => Math.abs(x - bx) < 35 && y >= by && y < by + 220);
    setPreviewBaton(index < 0 ? null : index);
  }
  return <><div className="pg-shell">
    <div className="pg-heading">
      <Link className="pg-title-baton pg-title-baton-left" href="/machine-sales/catch-the-baton" aria-label="Explore Catch the Baton machine"><img src="/media/hero/baton-sprite.webp" alt="" width="26" height="194" /></Link>
      <h1 id="intro" aria-label="The fun starts here."><span>THE FUN{" "}</span><span>STARTS HERE<span className="pg-stop">.<FoosBall /></span></span></h1>
      <Link className="pg-title-baton pg-title-baton-right" href="/machine-sales/catch-the-baton" aria-label="Explore Catch the Baton machine"><img src="/media/hero/baton-sprite.webp" alt="" width="26" height="194" /></Link>
    </div>
    <p className="pg-intro">Interactive games, live stalls and machine sales across India.</p>
    <div className="pg-tabs" role="group" aria-label="Playground categories">
      {entries.map((entry, index) => <button key={entry.kind} ref={el => { tabs.current[index] = el; }} type="button" id={`pg-tab-${index}`} aria-controls={`pg-panel-${index}`} aria-pressed={active === index} onKeyDown={event => changeTab(event, index)} onClick={() => { setDirection(index > active ? 1 : -1); setActive(index); }}>{entry.category}</button>)}
    </div>
    <div className="pg-stage" data-direction={direction} onPointerDownCapture={() => { swiped.current = false; }} onClickCapture={event => { if (swiped.current) { event.preventDefault(); event.stopPropagation(); swiped.current = false; } }} onTouchStart={event => { const t = event.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; }} onTouchEnd={event => {
      if (!touch.current) return;
      const t = event.changedTouches[0], dx = t.clientX - touch.current.x, dy = t.clientY - touch.current.y;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swiped.current = true; setDirection(dx < 0 ? 1 : -1);
        setActive(current => Math.max(0, Math.min(entries.length - 1, current + (dx < 0 ? 1 : -1))));
      }
      touch.current = null;
    }}>
      {entries.map((entry, index) => <div className="pg-object" data-kind={entry.kind} data-current={active === index} key={entry.kind} id={`pg-panel-${index}`}>
        <div className="pg-object-label"><Link href={entry.categoryHref}><span>{entry.link}</span><svg viewBox="0 0 100 24" aria-hidden="true"><path d="M1 1h55l20 20h21" /><circle cx="97" cy="21" r="2" /></svg></Link></div>
        <Link className={"pg-art-button" + (entry.kind === "baton" ? " pg-baton-stage" : "")} href={entry.href} aria-label={entry.action}
          onPointerMove={entry.kind === "baton" ? preview : entry.kind === "magnet" ? tilt : undefined}
          onPointerLeave={event => { setPreviewBaton(null); untilt(event); }}
          onBlur={() => setPreviewBaton(null)} onKeyDown={event => { if (entry.kind === "baton" && (event.key === "Enter" || event.key === " ")) setPreviewBaton(null); }}
          onFocus={event => { if (entry.kind === "baton" && event.currentTarget.matches(":focus-visible")) setPreviewBaton(0); }}>
          <span className="pg-ground" />
          {entry.kind === "foosball" ? <FoosArt /> : entry.kind === "magnet" ? <MagnetFan /> : <BatonArt falling={previewBaton !== null} selected={previewBaton ?? 0} />}
          <span className={"pg-cue" + (entry.kind === "baton" ? " pg-baton-cue" : "")} aria-hidden="true"><svg viewBox="0 0 24 24"><path d={entry.kind === "foosball" ? "M8 5l11 7-11 7z" : entry.kind === "baton" ? "M12 3v14m-5-5 5 5 5-5M5 21h14" : "M5 10a8 8 0 1 1 3 9M5 5v5h5"} /></svg>{entry.kind === "foosball" ? "Explore foosball" : entry.kind === "baton" ? "Explore machine" : "Explore designs"}</span>
        </Link>
        <Link className="pg-play-link" href={entry.href}>{entry.action} <Symbol name="arrow" size={17} /></Link>
      </div>)}
    </div>
    <HeroActions />
    <span className="pg-illustrative">Illustrative models</span>
    <noscript><style>{" .pg-stage{display:block!important}.pg-tabs{display:none!important}.pg-object{display:block!important;position:relative!important;width:100%!important;inset:auto!important}.pg-object .pg-art-button{height:auto!important}.pg-object .pg-object-label{position:relative!important;inset:auto!important} "}</style></noscript>
  </div>
  </>;
}
