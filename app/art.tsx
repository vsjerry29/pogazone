type SymbolName = "arrow" | "down" | "plus" | "minus" | "whatsapp";

export function Symbol({ name, size = 22 }: { name: SymbolName; size?: number }) {
  if (name === "whatsapp") {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.6 11.8a8.6 8.6 0 0 1-12.7 7.6L4 20.5l1.1-3.9a8.6 8.6 0 1 1 15.5-4.8Z"/><path d="M8.9 8.3c-.8.3-1 1.7-.4 2.8a9 9 0 0 0 4.6 4.2c1.2.4 2.4-.1 2.7-1l-2.2-1.3-.9.8a6.7 6.7 0 0 1-2.9-2.8l.6-.9-.8-1.7-.7-.1Z"/></svg>;
  }
  const shapes = {
    arrow: "M4 17 17 4m-10 0h10v10",
    down: "M11 3v14m-5-5 5 5 5-5",
    plus: "M5 11h12m-6-6v12",
    minus: "M5 11h12",
  };
  return <svg width={size} height={size} viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={shapes[name]} /></svg>;
}

export function Mark({ size = 34 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path d="M5 31 16 8h11c5 0 8 3 8 7 0 6-4 10-10 10h-8l-3 6H5Z" fill="currentColor" />
    <path d="M19 18h6c2 0 3-1 3-3 0-1-.7-1.5-2-1.5h-5L19 18Z" fill="var(--mark-ground, #f3f4e7)" />
    <path d="M25 30h9l-3 6h-9l3-6Z" fill="currentColor" />
  </svg>;
}

export function Court({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 640 455" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <path d="M-102 358 223 33q18-18 44-18h317q48 0 48 48v168q0 28-19 47L324 567M-57 384 253 74q14-14 35-14h273q28 0 28 28v132q0 16-13 29L292 533M-3 405 281 121q12-12 29-12h210q23 0 23 23v73q0 14-10 24L260 503" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    <path d="m164 94 77 77m-93-60 77 77m241 95 83 83m-100-66 83 83" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
  </svg>;
}

export function Baton({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 27 84" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="23" height="80" rx="9" fill="var(--lime)" stroke="var(--ink)" strokeWidth="2.6" />
    <path d="M3 59h21v12H3z" fill="var(--ink)" />
    <path d="M8 17v27" stroke="var(--paper)" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}
