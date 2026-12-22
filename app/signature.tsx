"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Symbol } from "./art";
import { AddExperience } from "./planning";

type Phase = "start" | "wait" | "drop" | "early" | "caught";
const labels: Record<Phase, string> = { start: "Start round", wait: "Wait for it", drop: "Catch!", early: "Try again", caught: "Play again" };

export function Signature() {
  const [phase, setPhase] = useState<Phase>("start");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const timer = useRef<number>(0);
  const droppedAt = useRef(0);

  useEffect(() => {
    function pause() {
      if (!document.hidden) return;
      clearTimeout(timer.current);
      setPhase(value => value === "wait" || value === "drop" ? "start" : value);
    }
    document.addEventListener("visibilitychange", pause);
    return () => { clearTimeout(timer.current); document.removeEventListener("visibilitychange", pause); };
  }, []);

  function press() {
    if (phase === "wait") {
      window.clearTimeout(timer.current);
      setPhase("early");
    } else if (phase === "drop") {
      const elapsed = Math.max(1, Math.round(performance.now() - droppedAt.current));
      setScore(elapsed);
      setBest(previous => previous > 0 ? Math.min(previous, elapsed) : elapsed);
      setPhase("caught");
    } else {
      setPhase("wait");
      timer.current = window.setTimeout(() => {
        droppedAt.current = performance.now();
        setPhase("drop");
      }, 1100 + Math.random() * 1800);
    }
  }

  return <div className="catch-board" data-phase={phase}>
    <div className="catch-track" aria-hidden="true"><i /></div>
    <div className="catch-content">
      <div className="catch-score" role="status" aria-live="polite">
        {phase === "caught" ? <><strong>{score}<small> ms</small></strong><span>Reaction time · Best {best} ms</span></>
          : phase === "early" ? <><strong>Too soon</strong><span>Wait until the baton drops.</span></>
          : <><strong>{phase === "drop" ? "Catch!" : phase === "wait" ? "Get ready" : "Ready?"}</strong><span>Use the button, Enter or Space.</span></>}
      </div>
      <button className="fold" type="button" onClick={press} onKeyDown={event => { if (event.repeat && [" ", "Enter"].includes(event.key)) event.preventDefault(); }}>{labels[phase]} <Symbol name="arrow" size={18} /></button>
      <div className="catch-book" hidden={phase !== "caught"}><AddExperience id="baton" compact /><Link href="/game-rentals/baton" className="ink-link">Book the real game</Link></div>
    </div>
  </div>;
}
