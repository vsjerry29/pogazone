"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Symbol } from "./art";
import { getExperience, occasions } from "./programme";
import { trackEnquiry, usePlan } from "./planning";
import { Picture } from "./ui";

export function EventBuilder({ phone }: { phone: string | null }) {
  const { plan, patch, toggle } = usePlan();
  const [contact, setContact] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const summary = useRef<HTMLDetailsElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const wide = matchMedia("(min-width: 741px)");
    const fit = () => { if (summary.current) summary.current.open = wide.matches; };
    fit();
    wide.addEventListener("change", fit);
    return () => wide.removeEventListener("change", fit);
  }, []);
  const selected = plan.ids.map(getExperience).filter(Boolean);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const digits = contact.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15 || !/^[+\d ()-]+$/.test(contact.phone)) {
      setError("Enter a valid phone number with 7 to 15 digits.");
      phoneInput.current?.focus();
      return;
    }
    setError("");
    const occasion = occasions.find(item => item.id === plan.occasion)?.name ?? "Other event";
    const message = [
      "Hello Pogazone! I’d like to enquire about an event.",
      "Name: " + contact.name.trim(), "Phone: " + contact.phone.trim(),
      "Event type: " + occasion, "City or venue: " + plan.city.trim(),
      "Date: " + (plan.date || "To be confirmed"),
      "Approximate guests: " + (plan.guests || "To be confirmed"),
      "Experiences: " + (selected.map(item => item.name).join(", ") || "Please suggest options"),
      "Please confirm availability.",
    ].join("\n");
    setDraft(message);
    if (phone) {
      const href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
      window.open(href, "_blank", "noopener,noreferrer");
      trackEnquiry("event", selected.length);
    }
  }

  return <div className="home-booking-panel">
    <details className="home-selection" ref={summary}>
      <summary>Selected experiences <span>{selected.length}</span></summary>
      {selected.length ? <ul>{selected.map(item => <li key={item.id}>
        {item.photo && <div className="home-selection-photo"><Picture photo={item.photo} sizes="64px" /></div>}
        <span>{item.name}</span><button type="button" className="disc" aria-label={"Remove " + item.name} onClick={event => {
          const row = event.currentTarget.closest("li");
          const next = row?.nextElementSibling ?? row?.previousElementSibling;
          (next?.querySelector("button") ?? summary.current?.querySelector("summary"))?.focus();
          toggle(item.id); setDraft("");
        }}><Symbol name="close" size={16} /></button>
      </li>)}</ul> : <p>No experiences selected. You can still ask for recommendations.</p>}
      <a className="home-text-action" href="/#games">Browse experiences</a>
    </details>
    <form className="home-enquiry-form" onSubmit={submit} onChange={() => { if (draft) setDraft(""); }}>
      <div className="home-form-field"><label htmlFor="booking-event-type">Event type</label><select id="booking-event-type" required value={plan.occasion} onChange={event => patch({ occasion: event.target.value })}>
        <option value="">Select event type</option>
        {[...occasions, { id: "other", name: "Other event" }].map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></div>
      <label>City or venue<input required autoComplete="address-level2" maxLength={120} pattern=".*\S.*" placeholder="City or venue" value={plan.city} onChange={event => patch({ city: event.target.value })} /></label>
      <label>Event date <span>(optional)</span><input type="date" max="9999-12-31" value={plan.date} onChange={event => patch({ date: event.target.value })} /></label>
      <label>Guest count <span>(optional)</span><input type="number" min="1" step="1" inputMode="numeric" placeholder="Guests" value={plan.guests} onChange={event => patch({ guests: event.target.value })} /></label>
      <label>Your name<input required autoComplete="name" maxLength={100} pattern=".*\S.*" value={contact.name} onChange={event => setContact({ ...contact, name: event.target.value })} /></label>
      <label>Phone number<input ref={phoneInput} required type="tel" autoComplete="tel" maxLength={25} aria-invalid={!!error} aria-describedby={error ? "home-phone-error" : undefined} value={contact.phone} onChange={event => { setContact({ ...contact, phone: event.target.value }); setError(""); }} /></label>
      {error && <p className="home-form-error" id="home-phone-error" role="alert">{error}</p>}
      <div className="home-form-submit"><button className="fold" type="submit">Send enquiry <Symbol name="arrow" size={19} /></button><span>Availability is confirmed by our team.</span></div>
      {draft && <div className="home-form-status" role="status">
        {phone ? <>Your enquiry is ready. <a href={"https://wa.me/" + phone + "?text=" + encodeURIComponent(draft)} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a> if it didn’t open.</> : <>WhatsApp is unavailable. Copy your enquiry below.<textarea readOnly value={draft} /></>}
      </div>}
    </form>
  </div>;
}
