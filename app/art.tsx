type Glyph = "arrow" | "down" | "plus" | "check" | "close";

export function Symbol({ name, size = 21 }: { name: Glyph; size?: number }) {
  const lines = {
    arrow: "M3.5 10h12.8m-5.2-5.2 5.2 5.2-5.2 5.2",
    down: "M10 3.5v12.8m-5.2-5.2 5.2 5.2 5.2-5.2",
    plus: "M4 10h12m-6-6v12",
    check: "M4 10.3 8 14l8-8",
    close: "m5 5 10 10m0-10L5 15",
  };
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={lines[name]} /></svg>;
}
