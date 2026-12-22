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
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(4);
  const inService = items.filter(item => filter === "all" || item.service === (filter === "games" ? "game-rentals" : "live-stalls"));
  const categories = [...new Set(inService.map(item => item.category))].sort();
  const query = search.trim().toLowerCase();
  const matching = inService.filter(item => (!category || item.category === category) && (!query || [item.name, item.category, item.copy].some(value => value.toLowerCase().includes(query))));
  const shown = matching.slice(0, limit);
  function reset() { setFilter("all"); setCategory(""); setSearch(""); setLimit(4); }
  return <section className="home-discovery home-section" id="games" aria-labelledby="discovery-heading">
    <div className="home-container">
      <div className="home-section-head">
        <h2 id="discovery-heading">Find your<br />experience.</h2>
        <div className="home-filter" role="group" aria-label="Filter experiences">
          {filters.map(option => <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => { setFilter(option.id); setCategory(""); setLimit(4); }}>{option.name}</button>)}
        </div>
      </div>
      <div className="home-discovery-controls">
        <div className="home-search-field"><label htmlFor="home-search">Search experiences</label><input id="home-search" type="search" value={search} placeholder="Search by name or activity" onChange={event => { setSearch(event.target.value); setLimit(8); }} /></div>
        <div className="home-category-field"><label htmlFor="home-category">Category</label><select id="home-category" value={category} onChange={event => { setCategory(event.target.value); setLimit(8); }}><option value="">All categories</option>{categories.map(name => <option key={name}>{name}</option>)}</select></div>
        {(search || category || filter !== "all") && <button className="home-text-action" type="button" onClick={reset}>Clear filters</button>}
      </div>
      <p className="sr-only" role="status">{matching.length} matching experiences.</p>
      <div className="home-gallery" key={filter}>
        {shown.map((item, index) => <article className="home-experience" key={item.id} style={{ "--reveal-index": Math.min(index, 3) } as CSSProperties}>
          <Link className="home-experience-image" href={experienceUrl(item)} aria-label={"View details for " + item.name}>
            {item.photo ? <Picture photo={item.photo} sizes="(max-width: 740px) 95vw, (max-width: 1000px) 50vw, 48vw" /> : <span className="home-image-fallback">{item.name}</span>}
          </Link>
          <div className="home-experience-caption">
            <div><h3><Link href={experienceUrl(item)}>{item.name}</Link></h3>{item.availability === "request" && <span className="home-availability">On request</span>}</div>
            <div className="home-experience-actions">
              <Link className="home-text-action" href={experienceUrl(item)}>View details<span className="sr-only"> for {item.name}</span></Link>
              <AddExperience id={item.id} />
            </div>
          </div>
        </article>)}
      </div>
      {!matching.length && <p className="home-empty">No experiences match. Try another search or <button className="home-text-action" type="button" onClick={reset}>clear filters</button>.</p>}
      <div className="home-gallery-end">
        <p>Illustrative imagery. All experiences are subject to availability confirmation.</p>
        {matching.length > limit && <button type="button" className="home-text-action" onClick={() => setLimit(value => value + 8)}>Show more experiences</button>}
        {limit > 4 && matching.length > 4 && <button type="button" className="home-text-action" onClick={() => setLimit(4)}>Show fewer</button>}
      </div>
    </div>
  </section>;
}
