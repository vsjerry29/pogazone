"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Court, Symbol } from "./art";
import { games, events, steps } from "./content";

const intro = "Hi Pogazone, I'd like to discuss games for an upcoming event.";

function whatsapp(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function EventSite({ phone }: { phone: string | null }) {
  const [activeGame, setActiveGame] = useState(games[0]);
  const [activeEvent, setActiveEvent] = useState<string | null>(events[0].name);
  const [game, setGame] = useState("");
  const [occasion, setOccasion] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  function clearDraft() {
    setDraft("");
    setError("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const details = [
      ["name", "Name"], ["company", "Company"], ["occasion", "Event type"], ["game", "Game"],
      ["venue", "City or venue"], ["date", "Date"], ["details", "Event details"],
    ] as const;
    if (!String(fields.get("name") ?? "").trim() || !String(fields.get("venue") ?? "").trim()) {
      setError("Enter your name and the city or venue.");
      return;
    }

    const brief = [intro, "", ...details.flatMap(([key, label]) => {
      const value = String(fields.get(key) ?? "").trim();
      return value ? [`${label}: ${value}`] : [];
    })].join("\n");
    setDraft(brief);
    if (phone) window.open(whatsapp(phone, brief), "_blank", "noopener,noreferrer");
  }

  return <>
    <section className="collection" id="games" aria-labelledby="games-title">
      <div className="shell">
        <h2 id="games-title">Game collection</h2>
        <div className="collection-grid">
          <div className="game-index" role="group" aria-label="Choose a game">
            {games.map(item => <button key={item.id} type="button" aria-pressed={activeGame.id === item.id} aria-controls="game-feature" onClick={() => setActiveGame(item)}>
              <span>{item.name}</span><Symbol name="arrow" size={21} />
            </button>)}
          </div>
          <article className={`game-feature theme-${activeGame.theme}`} id="game-feature" aria-labelledby="featured-game">
            <div className="game-photo" key={activeGame.id}><Image src={activeGame.image} alt={activeGame.alt} fill sizes="(max-width: 720px) 92vw, 63vw" /></div>
            <div className="game-content">
              <div><h3 id="featured-game">{activeGame.name}</h3><p className="format">{activeGame.format}</p><p>{activeGame.description}</p></div>
              <a className="line-link" href="#booking" onClick={() => { setGame(activeGame.name); clearDraft(); }}>Enquire about this game <Symbol name="arrow" size={18} /></a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="events" id="events" aria-labelledby="events-title">
      <div className="shell events-grid">
        <div className="events-info">
          <h2 id="events-title">Where we play</h2>
          <div className="event-list">
            {events.map((event, index) => {
              const open = activeEvent === event.name;
              return <div className="event-row" key={event.name}>
                <h3><button type="button" aria-expanded={open} aria-controls={`event-${index}`} onClick={() => setActiveEvent(open ? null : event.name)}>{event.name}<Symbol name={open ? "minus" : "plus"} size={21} /></button></h3>
                <div className="event-details" id={`event-${index}`} hidden={!open}>
                  <p>{event.description}</p>
                  <a href="#booking" className="line-link" onClick={() => { setOccasion(event.name); clearDraft(); }}>Plan this event <Symbol name="arrow" size={17} /></a>
                </div>
              </div>;
            })}
          </div>
        </div>
        <div className="events-visual">
          <Court />
          <div className="event-photo"><Image src="/media/gathering.webp" alt="Friends gathered around a foosball table react to the game" fill sizes="(max-width: 840px) 92vw, 49vw" /></div>
        </div>
      </div>
    </section>

    <section className="process" id="process" aria-labelledby="process-title">
      <div className="shell">
        <h2 id="process-title">How to book</h2>
        <ol className="process-list" role="list">
          {steps.map((step, index) => <li key={step.title}><span className="process-number" aria-hidden="true">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}
        </ol>
        <a className="line-link" href="#booking">Start your enquiry <Symbol name="down" size={18} /></a>
      </div>
    </section>

    <section className="booking" id="booking" tabIndex={-1} aria-labelledby="booking-title">
      <div className="shell booking-grid">
        <div className="booking-head">
          <h2 id="booking-title">Book <span className="keep-words">an event</span></h2>
          {phone && <a className="line-link" href={whatsapp(phone, intro)} target="_blank" rel="noreferrer"><Symbol name="whatsapp" /> Chat on WhatsApp</a>}
        </div>
        <form className="booking-form" onSubmit={submit} onChange={clearDraft}>
          <label>Your name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength={100} /></label>
          <label>Event type<select name="occasion" value={occasion} onChange={event => setOccasion(event.target.value)} required><option value="">Select an event type</option>{events.map(item => <option key={item.name}>{item.name}</option>)}<option>Other</option></select></label>
          <label>Game preference<select name="game" value={game} onChange={event => setGame(event.target.value)}><option value="">Help me choose</option>{games.map(item => <option key={item.id}>{item.name}</option>)}<option>Multiple games</option></select></label>
          <label>City or venue<input name="venue" required maxLength={120} /></label>
          <label>Event date <span>(optional)</span><input name="date" type="date" /></label>
          <label className="full">Event details <span>(optional)</span><textarea name="details" maxLength={850} rows={3} placeholder="Guest count, schedule or venue requirements" /></label>
          <div className="full"><button type="submit" className="ticket">{phone ? "Continue to WhatsApp" : "Prepare enquiry"} <Symbol name={phone ? "whatsapp" : "arrow"} size={20} /></button></div>
          <p className="full form-status" role="status">{error || (draft && (phone ? "Send the prepared message in WhatsApp to complete your enquiry." : "Your draft is ready to copy. Direct messaging is currently unavailable."))}</p>
          {draft && <div className="full">
            {phone ? <a className="line-link" href={whatsapp(phone, draft)} target="_blank" rel="noreferrer">Open prepared message <Symbol name="arrow" size={18} /></a> : <label>Enquiry draft<textarea readOnly value={draft} rows={6} /></label>}
          </div>}
        </form>
      </div>
    </section>
  </>;
}
