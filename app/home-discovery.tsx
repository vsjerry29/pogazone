"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { AddExperience } from "./planning";
import { experienceUrl, type Experience } from "./programme";
import { Picture } from "./ui";

type Filter = "all" | "games" | "stalls";
const filters: { id: Filter; name: string }[] = [
  { id: "all", name: "All" },
  { id: "games", name: "Games" },
  { id: "stalls", name: "Live stalls" },
];

export function HomeDiscovery({ items }: { items: Experience[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const matching = items.filter(item => filter === "all" || item.service === (filter === "games" ? "game-rentals" : "live-stalls"));
  const shown = expanded ? matching : matching.slice(0, 4);
  return <section className="home-discovery home-section" id="games" aria-labelledby="discovery-heading">
    <div className="home-container">
      <div className="home-section-head">
        <h2 id="discovery-heading">Find your<br />experience.</h2>
        <div className="home-filter" role="group" aria-label="Filter experiences">
          {filters.map(option => <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => { setFilter(option.id); setExpanded(false); }}>{option.name}</button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{matching.length} experiences in this category.</p>
      <div className="home-gallery" key={filter}>
        {shown.map((item, index) => <article className="home-experience" key={item.id} style={{ "--reveal-index": Math.min(index, 3) } as CSSProperties}>
          <Link className="home-experience-image" href={experienceUrl(item)} aria-label={"View details for " + item.name}>
            {item.photo ? <Picture photo={item.photo} sizes="(max-width: 740px) 95vw, (max-width: 1000px) 50vw, 48vw" /> : <span className="home-image-fallback">{item.name}</span>}
          </Link>
          <div className="home-experience-caption">
            <h3><Link href={experienceUrl(item)}>{item.name}</Link></h3>
            <div className="home-experience-actions">
              <Link className="home-text-action" href={experienceUrl(item)}>View details<span className="sr-only"> for {item.name}</span></Link>
              <AddExperience id={item.id} />
            </div>
          </div>
        </article>)}
      </div>
      <div className="home-gallery-end">
        <p>Illustrative imagery. All experiences are subject to availability confirmation.</p>
        {matching.length > 4 && <button type="button" className="home-text-action" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? "Show featured experiences" : "View all " + matching.length + " experiences"}</button>}
      </div>
    </div>
  </section>;
}
