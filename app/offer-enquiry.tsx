"use client";

import { useState, type FormEvent } from "react";
import { Symbol } from "./art";
import type { Group } from "./offerings";

export function OfferEnquiry({ group, name, phone }: { group: Group; name: string; phone: string | null }) {
  const [draft, setDraft] = useState("");
  const machine = group === "machines";
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    if (!get("name") || !get("city")) return;
    const text = [
      `Hi Pogazone, I'd like to enquire about ${name}.`,
      `Name: ${get("name")}`,
      `City/State: ${get("city")}`,
      machine ? `Quantity: ${get("quantity")}` : `Event date: ${get("date") || "To be confirmed"}`,
      !machine && get("guests") ? `Guest count: ${get("guests")}` : "",
      get("notes") ? `Details: ${get("notes")}` : "",
    ].filter(Boolean).join("\n");
    setDraft(text);
    if (phone) window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }
  return <form className="enquiry item-enquiry" onSubmit={submit} onChange={() => setDraft("")}>
    <label>Your name<input required name="name" autoComplete="name" maxLength={80} /></label>
    <label>City / state<input required name="city" maxLength={120} autoComplete="address-level2" /></label>
    {machine ? <label className="full">Quantity<input name="quantity" type="number" min="1" max="1000" defaultValue="1" required /></label> : <>
      <label>Event date <span>(optional)</span><input name="date" type="date" /></label>
      <label>Guests <span>(optional)</span><input name="guests" type="number" min="1" max="100000" /></label>
    </>}
    <label className="full">Requirements <span>(optional)</span><textarea name="notes" rows={4} maxLength={800} placeholder={machine ? "Preferred machine configuration, delivery postcode or questions" : "Event venue, duration, other activities or custom branding"} /></label>
    <div className="full"><button type="submit" className="strike dark-strike">{phone ? "Continue to WhatsApp" : "Prepare enquiry"} <span><Symbol name={phone ? "whatsapp" : "arrow"} /></span></button></div>
    {draft && <div className="full form-status" role="status">{phone ? <>Review and send the message in WhatsApp. <a className="ink-link" target="_blank" rel="noreferrer" href={`https://wa.me/${phone}?text=${encodeURIComponent(draft)}`}>Open message</a></> : <label>Copy this enquiry<textarea readOnly value={draft} rows={6} /></label>}</div>}
  </form>;
}
