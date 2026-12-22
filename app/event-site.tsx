"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Symbol } from "./art";
import { eventTypes, type Game } from "./content";
import { Arcade } from "./arcade/arcade";
import { GameCatalogue } from "./game-catalogue";

const greeting = "Hi Pogazone, I'd like to enquire about entertainment for an upcoming event.";

function chat(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function EventSite({ phone }: { phone: string | null }) {
  const [selected, setSelected] = useState<Game[]>([]);
  const [occasion, setOccasion] = useState("");
  const [openEvent, setOpenEvent] = useState<string | null>(eventTypes[0].name);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const browseGames = useRef<HTMLAnchorElement>(null);

  function clearDraft() {
    setDraft("");
    setError("");
  }

  function toggleGame(game: Game) {
    setSelected(current => current.some(item => item.id === game.id)
      ? current.filter(item => item.id !== game.id)
      : [...current, game]);
    clearDraft();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const read = (key: string) => String(fields.get(key) ?? "").trim();
    if (!read("name") || !read("location")) {
      setError("Enter your name and the event location.");
      return;
    }

    const details = [
      greeting,
      "",
      `Name: ${read("name")}`,
      ...(read("company") ? [`Company: ${read("company")}`] : []),
      `Event type: ${occasion}`,
      `Location: ${read("location")}`,
      `Date: ${read("date") || "To be confirmed"}`,
      "",
      "Selected activities:",
      ...(selected.length ? selected.map(game => `- ${game.name}${game.availability === "request" ? " (on request)" : ""}`) : ["Please suggest suitable activities."]),
      ...(read("guests") ? [`Guest count: ${read("guests")}`] : []),
      ...(read("notes") ? ["", `Event notes: ${read("notes")}`] : []),
    ];
    const brief = details.join("\n");
    setDraft(brief);
    setError("");
    if (phone) window.open(chat(phone, brief), "_blank", "noopener,noreferrer");
  }

  return <>
    <GameCatalogue selected={selected} toggleGame={toggleGame} />

    <Arcade />

    <section className="events" id="events" aria-labelledby="events-title">
      <div className="wrap events-grid">
        <div className="event-print">
          <Image src="/media/press-event.webp" alt="Halftone illustration of people cheering around a foosball table" fill sizes="(max-width: 820px) 90vw, 52vw" />
        </div>
        <div className="events-copy">
          <h2 id="events-title">Where we play</h2>
          <div className="event-list">
            {eventTypes.map((item, index) => {
              const expanded = openEvent === item.name;
              return <div key={item.name} className="event-row">
                <h3><button type="button" aria-expanded={expanded} aria-controls={`event-${index}`} onClick={() => setOpenEvent(expanded ? null : item.name)}>{item.name}<span><Symbol name={expanded ? "close" : "plus"} size={18} /></span></button></h3>
                <div id={`event-${index}`} className="event-detail" hidden={!expanded}>
                  <p>{item.copy}</p>
                  <a href="#booking" className="ink-link" onClick={() => { setOccasion(item.name); clearDraft(); }}>Enquire for this event <Symbol name="arrow" size={17} /></a><Link className="ink-link event-more" href={`/events/${item.slug}`}>Explore this event type <Symbol name="arrow" size={17}/></Link>
                </div>
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>

    <section className="booking" id="booking" tabIndex={-1} aria-labelledby="booking-title">
      <div className="wrap booking-grid">
        <div className="booking-intro">
          <h2 id="booking-title">Plan <span>your event</span></h2>
          <p>Share your shortlist, date and venue. We accept event enquiries across India and will confirm the available setup with you.</p>
          {phone && <a className="ink-link" target="_blank" rel="noreferrer" href={chat(phone, greeting)}><Symbol name="whatsapp" /> Chat on WhatsApp</a>}
        </div>
        <form className="enquiry" onSubmit={submit} onChange={clearDraft}>
          <fieldset className="full shortlist">
            <legend>Selected activities (optional)</legend>
            {selected.length > 0 && <ul role="list">
              {selected.map(game => <li key={game.id}><button type="button" className="selected-game" aria-label={`Remove ${game.name}`} onClick={event => {
                const item = event.currentTarget.closest("li");
                const sibling = item?.nextElementSibling ?? item?.previousElementSibling;
                (sibling?.querySelector("button") ?? browseGames.current)?.focus();
                toggleGame(game);
              }}>{game.name}<Symbol name="close" size={16} /></button></li>)}
            </ul>}
            <a ref={browseGames} className="ink-link" href="#games">{selected.length ? "Browse more activities" : "Choose activities"} <Symbol name="arrow" size={16} /></a>
          </fieldset>
          <label>Your name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={100} /></label>
          <label className="event-field">Event type<select name="occasion" value={occasion} onChange={event => setOccasion(event.target.value)} required><option value="">Choose an event type</option>{eventTypes.map(item => <option key={item.name}>{item.name}</option>)}<option>Other</option></select></label>
          <label className="event-field">City or venue<input name="location" required maxLength={120} /></label>
          <label className="event-field">Event date <span>(optional)</span><input name="date" type="date" /></label>
          <label className="full">Guest count <span>(optional)</span><input type="number" name="guests" min="1" max="100000" /></label>
          <label className="full">Event notes <span>(optional)</span><textarea name="notes" rows={3} maxLength={700} placeholder="Guest count, schedule or venue requirements" /></label>
          <div className="full"><button type="submit" className="strike dark-strike">{phone ? "Continue to WhatsApp" : "Prepare enquiry"} <span><Symbol name={phone ? "whatsapp" : "arrow"} /></span></button></div>
          <p className="full form-status" role="status">{error || (draft && (phone ? "Review and send the prepared message in WhatsApp." : "Direct messaging is unavailable. Your enquiry is ready to copy."))}</p>
          {draft && <div className="full">{phone
            ? <a className="ink-link" href={chat(phone, draft)} target="_blank" rel="noreferrer">Open prepared message <Symbol name="arrow" size={17} /></a>
            : <label>Enquiry draft<textarea readOnly value={draft} rows={6} /></label>}
          </div>}
        </form>
      </div>
    </section>
  </>;
}

