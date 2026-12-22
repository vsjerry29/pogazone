"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Symbol } from "./art";
import { experiences, getExperience } from "./programme";

const storageKey = "pogazone-event-plan";
type Plan = { ids: string[]; occasion: string; city: string; date: string; guests: string };
const initial: Plan = { ids: [], occasion: "", city: "", date: "", guests: "" };
const Planning = createContext<{ plan: Plan; patch: (next: Partial<Plan>) => void; toggle: (id: string) => void } | null>(null);

export function PlanningProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (saved && typeof saved === "object") {
        const stored = Object.fromEntries(["occasion", "city", "date", "guests"].filter(key => typeof saved[key] === "string").map(key => [key, saved[key]]));
        setPlan({ ...initial, ...stored, ids: Array.isArray(saved.ids) ? [...new Set<string>(saved.ids.filter((id: unknown) => experiences.some(item => item.id === id)))] : [] });
      }
    } catch { /* The planner also works with storage disabled. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(storageKey, JSON.stringify(plan)); } catch { /* Storage is optional. */ }
  }, [plan, ready]);

  function patch(next: Partial<Plan>) { setPlan(current => ({ ...current, ...next })); }
  function toggle(id: string) {
    setPlan(current => ({ ...current, ids: current.ids.includes(id) ? current.ids.filter(item => item !== id) : [...current.ids, id] }));
  }
  return <Planning.Provider value={{ plan, patch, toggle }}>{children}</Planning.Provider>;
}

export function usePlan() { return useContext(Planning)!; }

export function AddExperience({ id, compact = false, secondary = false }: { id: string; compact?: boolean; secondary?: boolean }) {
  const { plan, toggle } = usePlan();
  const selected = plan.ids.includes(id);
  const name = getExperience(id).name;
  const text = selected ? "Added to event" : "Add to event";
  const label = compact ? (selected ? "Remove " + name + " from event" : "Add " + name + " to event") : text + ": " + name;
  return <button type="button" className={compact ? "disc add-disc" : secondary ? "ink-link" : "fold"} aria-label={label} aria-pressed={selected} onClick={() => toggle(id)}>
    {!compact && text} <Symbol name={selected ? "check" : "plus"} size={19} />
  </button>;
}

export function PlanLink({ className = "fold" }: { className?: string }) {
  const { plan } = usePlan();
  return <Link className={className} href="/#booking">Plan an event{plan.ids.length > 0 && <span className="plan-count">{plan.ids.length}<span className="sr-only"> selected</span></span>}<Symbol name="arrow" size={19} /></Link>;
}

export function PlanOccasion({ id, children = "Plan this event" }: { id: string; children?: ReactNode }) {
  const { patch } = usePlan();
  return <Link className="fold" href="/#booking" onClick={() => patch({ occasion: id })}>{children}<Symbol name="arrow" size={19} /></Link>;
}

export function trackEnquiry(kind: string, count = 0) {
  window.dispatchEvent(new CustomEvent("pogazone:enquiry", { detail: { kind, count, channel: "whatsapp" } }));
}

export function WhatsAppAction({ href, kind, children, secondary = false }: { href: string | null; kind: string; children: ReactNode; secondary?: boolean }) {
  return href ? <a className={secondary ? "ink-link" : "fold"} href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackEnquiry(kind)}>{children}</a> : <p>WhatsApp is currently unavailable.</p>;
}

export function FloatingWhatsApp({ href }: { href: string | null }) {
  const pathname = usePathname();
  const [visibleEnquiryPath, setVisibleEnquiryPath] = useState<string | null>(null);
  const [visibleHero, setVisibleHero] = useState(false);
  useEffect(() => {
    const hero = pathname === "/" ? document.querySelector(".playground-hero") : null;
    if (!hero) { setVisibleHero(false); return; }
    const observer = new IntersectionObserver(([entry]) => setVisibleHero(entry.isIntersecting), { threshold: .1 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    const enquiry = document.querySelector("#booking, #enquire");
    if (!enquiry) return;
    const observer = new IntersectionObserver(([entry]) => setVisibleEnquiryPath(entry.isIntersecting ? pathname : null), { rootMargin: "-68px 0px -18% 0px" });
    observer.observe(enquiry);
    return () => observer.disconnect();
  }, [pathname]);

  return href && <a className="floating-whatsapp" data-hero-visible={pathname === "/" && visibleHero} data-enquiry-visible={pathname === visibleEnquiryPath} href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Pogazone on WhatsApp" onClick={() => trackEnquiry("event_direct")}><Image src="/media/whatsapp-glyph.svg" alt="" width={27} height={27} loading="eager" unoptimized /><span>WhatsApp</span></a>;
}
