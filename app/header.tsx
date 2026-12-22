"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Symbol } from "./art";
import { PlanLink } from "./planning";
import { services } from "./programme";
import { Wordmark } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<"experiences" | "mobile" | null>(null);
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const experienceButton = useRef<HTMLButtonElement>(null);
  const mobileExperiences = useRef<HTMLDetailsElement>(null);

  useEffect(() => { setOpen(null); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      (open === "mobile" ? menuButton : experienceButton).current?.focus();
      setOpen(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function close() { setOpen(null); if (mobileExperiences.current) mobileExperiences.current.open = false; }

  return <header className="site-header" ref={root}>
    <div className="wrap header-line">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-parent">
          <button ref={experienceButton} className="nav-link" type="button" aria-controls="experience-nav" aria-expanded={open === "experiences"} onClick={() => setOpen(open === "experiences" ? null : "experiences")}>Experiences<Symbol name="down" size={14} /></button>
          <div className="drop-nav" id="experience-nav" data-open={open === "experiences"} inert={open !== "experiences"} aria-hidden={open !== "experiences"}>{services.map(service => <Link key={service.id} href={"/" + service.id} aria-current={pathname === "/" + service.id ? "page" : undefined} onClick={close}>{service.name}</Link>)}</div>
        </div>
        <Link className="nav-link" href="/events" aria-current={pathname.startsWith("/events") ? "page" : undefined}>Events</Link>
        <Link className="nav-link" href="/gallery" aria-current={pathname === "/gallery" ? "page" : undefined}>Gallery</Link>
        <Link className="nav-link" href="/machine-sales" aria-current={pathname.startsWith("/machine-sales") ? "page" : undefined}>Machine Sales</Link>
      </nav>
      <div className="header-actions" onClick={close}><PlanLink /></div>
      <button ref={menuButton} className="disc menu-toggle" aria-label={open === "mobile" ? "Close menu" : "Open menu"} aria-expanded={open === "mobile"} aria-controls="mobile-nav" type="button" onClick={() => setOpen(open === "mobile" ? null : "mobile")}>{open === "mobile" ? <Symbol name="close" /> : <span aria-hidden="true"><i /><i /></span>}</button>
    </div>
    <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" data-open={open === "mobile"} inert={open !== "mobile"} aria-hidden={open !== "mobile"}>
      <details ref={mobileExperiences}><summary>Experiences</summary><div>{services.map(service => <Link key={service.id} href={"/" + service.id} aria-current={pathname.startsWith("/" + service.id) ? "page" : undefined} onClick={close}>{service.name}</Link>)}</div></details>
      <Link href="/events" aria-current={pathname.startsWith("/events") ? "page" : undefined} onClick={close}>Events</Link>
      <Link href="/gallery" aria-current={pathname === "/gallery" ? "page" : undefined} onClick={close}>Gallery</Link>
      <Link href="/machine-sales" aria-current={pathname.startsWith("/machine-sales") ? "page" : undefined} onClick={close}>Machine Sales</Link>
    </nav>
  </header>;
}
