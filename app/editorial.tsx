"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Symbol } from "./art";
import { AddExperience } from "./planning";
import { availabilityLabel, experienceUrl, type Experience, type Photo } from "./programme";
import { Picture, TextLink } from "./ui";

export function HeroMotion({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLDivElement>(null);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    hero.current?.style.setProperty("--shift-x", ((event.clientX - bounds.left) / bounds.width - .5) * 15 + "px");
    hero.current?.style.setProperty("--shift-y", ((event.clientY - bounds.top) / bounds.height - .5) * 12 + "px");
    const link = (event.target as Element).closest<HTMLElement>("[data-magnetic]");
    if (link) {
      const box = link.getBoundingClientRect();
      link.style.setProperty("--mag-x", ((event.clientX - box.left) / box.width - .5) * 10 + "px");
      link.style.setProperty("--mag-y", ((event.clientY - box.top) / box.height - .5) * 8 + "px");
    }
  }
  return <div className="hero-grid wrap" ref={hero} onPointerMove={move} onPointerLeave={() => {
    hero.current?.style.removeProperty("--shift-x");
    hero.current?.style.removeProperty("--shift-y");
  }} onPointerOut={event => {
    const link = (event.target as Element).closest<HTMLElement>("[data-magnetic]");
    if (link && !link.contains(event.relatedTarget as Node)) {
      link.style.removeProperty("--mag-x");
      link.style.removeProperty("--mag-y");
    }
  }}>{children}</div>;
}

export function RouteMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 769px)").matches || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4)) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    async function enable() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-scroll-image]").forEach(element => {
          gsap.fromTo(element, { scale: 1.105 }, { scale: 1, ease: "none", scrollTrigger: { trigger: element, start: "top 96%", end: "bottom 43%", scrub: 0.55 } });
        });
      });
      stop = () => context.revert();
    }
    const timer = window.setTimeout(() => { void enable(); }, 500);
    return () => { cancelled = true; window.clearTimeout(timer); stop?.(); };
  }, [pathname]);
  return null;
}

export function Featured({ items }: { items: (Experience & { photo: Photo })[] }) {
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = rail.current;
    if (!track) return;
    const mobile = matchMedia("(max-width: 740px)");
    const cards = Array.from(track.querySelectorAll("article"));
    let frame = 0;
    function updateChapter() {
      if (!track || !cards.length || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = track.getBoundingClientRect();
        if (!mobile.matches && (bounds.top > innerHeight || bounds.bottom < 0)) return;
        const readingPoint = mobile.matches ? track.scrollLeft + cards[0].offsetLeft : innerHeight * .47;
        const distances = cards.map(card => {
          if (mobile.matches) return Math.abs(card.offsetLeft - readingPoint);
          const rect = card.getBoundingClientRect();
          return Math.abs(rect.top + rect.height / 2 - readingPoint);
        });
        setActive(distances.indexOf(Math.min(...distances)));
      });
    }
    updateChapter();
    track.addEventListener("scroll", updateChapter, { passive: true });
    window.addEventListener("scroll", updateChapter, { passive: true });
    window.addEventListener("resize", updateChapter);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", updateChapter);
      window.removeEventListener("scroll", updateChapter);
      window.removeEventListener("resize", updateChapter);
    };
  }, []);

  function jump(index: number) {
    const track = rail.current;
    const cards = track?.querySelectorAll("article");
    const card = cards?.[index];
    if (!track || !cards?.length || !card) return;
    track.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <div className="feature-grid">
    <div className="feature-stage">
      <div className="feature-frame" aria-hidden="true">
        {items.map((item, index) => <div className="chapter-layer" data-active={index === active} key={item.id}><Picture photo={item.photo} /></div>)}
      </div>
      <div className="chapter-footer"><span>Illustrative imagery</span><div aria-label="Jump to an experience">{items.map((entry, index) => <a href={"#feature-" + entry.id} key={entry.id} aria-label={entry.name} aria-current={active === index ? "location" : undefined}><i /></a>)}</div></div>
    </div>
    <div className="feature-rail" id="feature-track" ref={rail}>{items.map((entry, index) => <article key={entry.id} id={"feature-" + entry.id} data-index={index} data-active={index === active}>
      <div className="feature-mobile"><Picture photo={entry.photo} /></div>
      <h3>{entry.name}</h3><p>{entry.copy}</p>
      <div className="action-row"><Link className="ink-link" href={experienceUrl(entry)}>Explore experience<span className="sr-only">{": " + entry.name}</span></Link><AddExperience id={entry.id} compact /></div>
    </article>)}</div>
    <div className="feature-mobile-nav"><span>Illustrative imagery</span><div aria-label="Go to an experience">{items.map((entry, index) => <button key={entry.id} type="button" aria-label={"Show " + entry.name} aria-controls="feature-track" aria-current={active === index ? "true" : undefined} onClick={() => jump(index)}><i /></button>)}</div></div>
  </div>;
}

export function Lightbox({ items, product = false }: { items: { name: string; photo: Photo }[]; product?: boolean }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const pop = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const item = items[active];

  function move(by: number) {
    setActive(index => (index + by + items.length) % items.length);
    setZoomed(false);
  }
  function open(index: number) {
    setActive(index); setZoomed(false);
    pop.current?.showModal();
    closeButton.current?.focus();
  }

  return <>
    {product ? <div className="product-photos">
      <button type="button" className="product-main" onClick={() => open(active)} aria-label={"Zoom " + item.name}><Picture photo={item.photo} /><span className="disc"><Symbol name="plus" /></span></button>
      <div className="thumbnails">{items.map((entry, index) => <button key={entry.name} type="button" onClick={() => setActive(index)} aria-label={"Show " + entry.name} aria-pressed={active === index}><Picture photo={entry.photo} sizes="100px" /></button>)}</div>
    </div> : <div className="contact-sheet">{items.map((entry, index) => <button type="button" key={entry.name} className="sheet-item" aria-label={"View " + entry.name} onClick={() => open(index)}><Picture photo={entry.photo} /><span>{entry.name}<i><Symbol name="plus" size={18} /></i></span></button>)}</div>}
    <dialog className="lightbox" aria-label={product ? "Machine photos" : "Gallery images"} ref={pop} onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1); }
    }} onClick={event => { if (event.target === event.currentTarget) pop.current?.close(); }}>
      <div className="lightbox-inner">
        <div className="lightbox-top"><p aria-live="polite">{item.name} <span>{active + 1} / {items.length}</span></p><button type="button" ref={closeButton} className="disc" aria-label="Close image viewer" onClick={() => pop.current?.close()}><Symbol name="close" /></button></div>
        <div className="lightbox-photo" data-zoomed={zoomed} onTouchStart={event => { startX.current = event.touches[0].clientX; }} onTouchEnd={event => {
          if (startX.current !== null) {
            const dx = event.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 42) move(dx < 0 ? 1 : -1);
          }
          startX.current = null;
        }}><Picture photo={item.photo} sizes="(max-width: 740px) 94vw, 83vw" /></div>
        <div className="lightbox-controls"><button type="button" className="disc previous" onClick={() => move(-1)} aria-label="Previous image"><Symbol name="arrow" /></button>{product && <button type="button" className="ink-link" onClick={() => setZoomed(value => !value)}>{zoomed ? "Reset zoom" : "Zoom in"}</button>}<button type="button" className="disc" onClick={() => move(1)} aria-label="Next image"><Symbol name="arrow" /></button></div>
      </div>
    </dialog>
  </>;
}

export function Catalogue({ items }: { items: Experience[] }) {
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [preview, setPreview] = useState("");
  const categories = [...new Set(items.map(item => item.category))];
  const query = search.trim().toLowerCase();
  const shown = items.filter(item => (!filter || item.category === filter) && [item.name, item.copy, item.category].some(text => text.toLowerCase().includes(query)));
  const active = shown.find(item => item.id === preview) ?? shown[0];
  return <div className="catalogue">
    <div className="catalogue-controls"><div className="filter-bar" aria-label="Filter by category">
      {["", ...categories].map(category => <button key={category} type="button" aria-pressed={category === filter} onClick={() => { setFilter(category); setPreview(""); }}>{category || "All experiences"}</button>)}
    </div><label className="search-box"><span className="sr-only">Search experiences</span><svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.4" cy="8.4" r="5.4" stroke="currentColor" strokeWidth="1.6"/><path d="m12.5 12.5 4 4" stroke="currentColor" strokeWidth="1.6"/></svg><input type="search" placeholder="Search experiences" value={search} onChange={event => setSearch(event.target.value)} /></label></div>
    <p className="sr-only" role="status">{shown.length} matching experiences</p>
    {active ? <div className="catalogue-grid"><figure className="catalogue-preview">{active.photo ? <Picture key={active.id} photo={active.photo} className="catalogue-picture" /> : <div className="catalogue-no-photo" key={active.id}><p>{active.copy}</p></div>}<figcaption><div>{active.name}<small>{availabilityLabel(active)}</small></div>{active.photo && <span>Illustrative imagery</span>}</figcaption></figure>
      <ul>{shown.map(item => <li key={item.id}>
        <button type="button" className="preview-name" aria-pressed={active.id === item.id} onPointerEnter={event => { if (event.pointerType === "mouse") setPreview(item.id); }} onFocus={() => setPreview(item.id)} onClick={() => setPreview(item.id)}>{item.name}</button>
        <Link className="catalogue-detail" href={experienceUrl(item)} aria-label={"Details about " + item.name}>Details</Link>
        <AddExperience id={item.id} compact />
      </li>)}</ul>
    </div> : <p className="empty-state">No experiences match your search.</p>}
    <p className="catalogue-note">All bookings are subject to availability confirmation.</p>
  </div>;
}
