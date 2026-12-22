"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Symbol } from "./art";
import { experiences, getExperience, occasions } from "./programme";
import { trackEnquiry, usePlan } from "./planning";

const steps = ["Event", "Experiences", "Contact", "Review"] as const;
const questions = ["Tell us about your event", "Choose your experiences", "Who should we speak to?", "Review your enquiry"];
const groups = [
  { id: "game-rentals", name: "Games" },
  { id: "live-stalls", name: "Live stalls" },
] as const;

export function EventBuilder({ phone }: { phone: string | null }) {
  const { plan, patch, toggle } = usePlan();
  const [step, setStep] = useState(0);
  const [contact, setContact] = useState({ name: "", company: "", notes: "" });
  const heading = useRef<HTMLHeadingElement>(null);
  const shortlist = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const details = shortlist.current;
    if (!details) return;
    const wide = matchMedia("(min-width: 741px)");
    const fit = () => { details.open = wide.matches; };
    fit();
    wide.addEventListener("change", fit);
    return () => wide.removeEventListener("change", fit);
  }, []);
  const eventName = occasions.find(item => item.id === plan.occasion)?.name ?? (plan.occasion ? "Other event" : "");
  const names = plan.ids.map(id => getExperience(id).name);
  const date = new Date(plan.date + "T00:00:00Z");
  const formattedDate = Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(date) : "";
  const message = [
    "Hello Pogazone! I’d like to enquire about an event.", "", "Name: " + contact.name.trim(),
    ...(contact.company.trim() ? ["Company: " + contact.company.trim()] : []),
    "Event type: " + eventName, "City or venue: " + plan.city.trim(), "Date: " + (formattedDate || "To be confirmed"),
    "Approximate guests: " + (plan.guests || "To be confirmed"),
    "Experiences: " + (names.join(", ") || "I’d like suggestions."),
    ...(contact.notes.trim() ? ["Event notes: " + contact.notes.trim()] : []), "", "Please confirm availability.",
  ].join("\n");

  function goTo(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    goTo(step + 1);
  }

  function remove(id: string, button: HTMLButtonElement) {
    const row = button.closest("li");
    const sibling = row?.nextElementSibling ?? row?.previousElementSibling;
    (sibling?.querySelector("button") ?? shortlist.current?.querySelector("summary"))?.focus();
    toggle(id);
  }

  return <div className="builder-grid">
    <details className="builder-summary" ref={shortlist}>
      <summary><span>Your event plan</span><span className="summary-count">{names.length} selected <Symbol name="down" size={14} /></span></summary>
      <div className="builder-summary-body">
        {eventName && <p><strong>{eventName}</strong>{plan.city.trim() && <span>{plan.city.trim()}</span>}</p>}
        {formattedDate && <p>{formattedDate}</p>}
        {plan.guests && <p>{plan.guests} guests</p>}
        {names.length ? <ul>{plan.ids.map(id => <li key={id}>{getExperience(id).name}<button type="button" className="disc" aria-label={"Remove " + getExperience(id).name + " from shortlist"} onClick={event => remove(id, event.currentTarget)}><Symbol name="close" size={15} /></button></li>)}</ul> : <p>Your selected experiences will appear here.</p>}
      </div>
    </details>
    <div className="planner builder">
      <ol className="builder-steps" aria-label="Enquiry progress">{steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined} data-complete={index < step}>{index < step ? <button type="button" onClick={() => goTo(index)} aria-label={"Edit " + label.toLowerCase()}>{label}</button> : <span>{label}</span>}</li>)}</ol>
      <div className="builder-stage" key={step}>
        <h3 ref={heading} tabIndex={-1}>{questions[step]}</h3>
        {step === 3 ? <div className="review">
          <dl><div><dt>Name</dt><dd>{contact.name}</dd></div>{contact.company && <div><dt>Company</dt><dd>{contact.company}</dd></div>}<div><dt>Event</dt><dd>{eventName}</dd></div><div><dt>City or venue</dt><dd>{plan.city}</dd></div><div><dt>Date</dt><dd>{formattedDate || "To be confirmed"}</dd></div><div><dt>Guests</dt><dd>{plan.guests || "To be confirmed"}</dd></div><div><dt>Experiences</dt><dd>{names.join(", ") || "Open to suggestions"}</dd></div>{contact.notes && <div><dt>Event notes</dt><dd>{contact.notes}</dd></div>}</dl>
          <div className="action-row builder-actions"><button className="ink-link" type="button" onClick={() => goTo(2)}>Back</button>
            {phone && <a className="fold" href={"https://wa.me/" + phone + "?text=" + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer" onClick={() => trackEnquiry("event", names.length)}>Continue to WhatsApp</a>}
          </div>
          {!phone && <label className="draft-fallback">Enquiry draft<textarea readOnly rows={7} value={message} /></label>}
        </div> : <form onSubmit={advance}>
          {step === 0 && <>
            <fieldset className="builder-options"><legend>Event type</legend>
              {[...occasions, { id: "other", name: "Other event" }].map(item => <label className="choice" key={item.id}><input type="radio" name="event-type" value={item.id} required checked={plan.occasion === item.id} onChange={() => patch({ occasion: item.id })} /><span>{item.name}</span></label>)}
            </fieldset>
            <div className="planner-fields">
              <label>City or venue<input required value={plan.city} onChange={event => patch({ city: event.target.value })} autoComplete="address-level2" maxLength={120} pattern=".*\S.*" /></label>
              <label>Event date <span>(optional)</span><input type="date" value={plan.date} onChange={event => patch({ date: event.target.value })} max="9999-12-31" /></label>
              <label>Approx. guests <span>(optional)</span><input type="number" min="1" step="1" inputMode="numeric" value={plan.guests} onChange={event => patch({ guests: event.target.value })} /></label>
            </div>
          </>}
          {step === 1 && <>
            <p>Choose any that interest you, or continue for suggestions.</p>
            {groups.map(group => <fieldset className="builder-options" key={group.id}><legend>{group.name}</legend>
              {experiences.filter(item => item.service === group.id && !item.additional).map(item => <label className="choice experience-option" key={item.id}><input type="checkbox" checked={plan.ids.includes(item.id)} onChange={() => toggle(item.id)} /><span>{item.name}</span></label>)}
            </fieldset>)}
            <details className="builder-extra">
              <summary>More experiences on request</summary>
              {groups.map(group => <fieldset className="builder-options" key={group.id}><legend>{group.name}</legend>
                {experiences.filter(item => item.service === group.id && item.additional).map(item => <label className="choice experience-option" key={item.id}><input type="checkbox" checked={plan.ids.includes(item.id)} onChange={() => toggle(item.id)} /><span>{item.name}</span></label>)}
              </fieldset>)}
            </details>
          </>}
          {step === 2 && <div className="planner-fields contact-fields">
            <label>Your name<input required value={contact.name} onChange={event => setContact({ ...contact, name: event.target.value })} autoComplete="name" maxLength={80} pattern=".*\S.*" /></label>
            <label>Company <span>(optional)</span><input value={contact.company} onChange={event => setContact({ ...contact, company: event.target.value })} autoComplete="organization" maxLength={100} /></label>
            <label>Event notes <span>(optional)</span><textarea value={contact.notes} onChange={event => setContact({ ...contact, notes: event.target.value })} rows={3} maxLength={700} /></label>
          </div>}
          <div className="action-row builder-actions">{step > 0 && <button className="ink-link" type="button" onClick={() => goTo(step - 1)}>Back</button>}<button type="submit" className="fold">{step === 2 ? "Review enquiry" : step === 0 ? "Choose experiences" : "Continue to contact"}</button></div>
        </form>}
      </div>
    </div>
  </div>;
}
