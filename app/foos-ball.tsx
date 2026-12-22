"use client";

import { useId } from "react";

export function FoosBall() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return <svg viewBox="0 0 100 100" aria-hidden="true" className="pg-foos-ball">
    <defs><radialGradient id={id} cx="32%" cy="24%" r="78%"><stop stopColor="#fff18a" /><stop offset=".42" stopColor="#f5cd39" /><stop offset=".82" stopColor="#d79c0a" /><stop offset="1" stopColor="#9b6407" /></radialGradient></defs>
    <circle cx="50" cy="50" r="48" fill={`url(#${id})`} />
    <path d="M14 27c14 17 48 38 77 43M17 22c16 18 47 36 76 42" fill="none" stroke="#a56d08" strokeWidth="1.3" opacity=".38" />
    <ellipse cx="33" cy="20" rx="12" ry="5" fill="#fff6b0" opacity=".55" transform="rotate(-24 33 20)" />
  </svg>;
}
