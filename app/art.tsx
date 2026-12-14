type Glyph = "arrow" | "down" | "plus" | "check" | "close" | "whatsapp";

export function Symbol({ name, size = 21 }: { name: Glyph; size?: number }) {
  const lines = {
    arrow: "M3.5 10h12.8m-5.2-5.2 5.2 5.2-5.2 5.2",
    down: "M10 3.5v12.8m-5.2-5.2 5.2 5.2 5.2-5.2",
    plus: "M4 10h12m-6-6v12",
    check: "M4 10.3 8 14l8-8",
    close: "m5 5 10 10m0-10L5 15",
    whatsapp: "M17.6 9.9a7.5 7.5 0 0 1-11.2 6.5l-3.9 1 1.1-3.6a7.5 7.5 0 1 1 14-3.9ZM7.2 6.5c-1 .3-.8 2.2 0 3.3a7.4 7.4 0 0 0 3.8 3c1.4.3 2-.4 2.2-1.1l-1.9-1.1-.8.6a5.5 5.5 0 0 1-2.3-2.2l.5-.8-.8-1.6-.7-.1Z",
  };
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={lines[name]} /></svg>;
}

export function Mark() {
  return <svg width="34" height="34" viewBox="0 0 44 44" fill="currentColor" aria-hidden="true"><path d="M4 29 19 9h15l-7 10h9L22 37h-9l7-10H4z"/><circle cx="36" cy="8" r="3"/></svg>;
}

export function PrintTrails() {
  return <svg className="print-trails" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
    <defs><pattern id="press-dots" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><circle cx="3" cy="3" r="2.15" fill="currentColor"/></pattern></defs>
    <path d="M223 305C396 168 607 101 1007 31v31C658 115 403 184 223 305Z" fill="url(#press-dots)" />
    <path d="M230 343C458 230 676 172 1030 131M357 371c207-93 397-136 679-163" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>;
}
