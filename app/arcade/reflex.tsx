"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Symbol } from "../art";

type Phase = "start" | "wait" | "catch" | "early" | "result";

const labels: Record<Phase, string> = {
  start: "Start round", wait: "Wait for the signal", catch: "Catch!", early: "Try again", result: "Play again",
};

export function Reflex({ active }: { active: boolean }) {
  const [phase, setPhase] = useState<Phase>("start");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const startTime = useRef(0);

  useEffect(() => {
    if (!active || phase !== "wait") return;
    const timer = window.setTimeout(() => setPhase("catch"), 1100 + Math.random() * 2300);
    return () => window.clearTimeout(timer);
  }, [active, phase]);

  useLayoutEffect(() => {
    if (phase === "catch") startTime.current = performance.now();
  }, [active, phase]);

  useEffect(() => {
    function pauseRound() {
      if (document.hidden) setPhase(current => current === "wait" || current === "catch" ? "start" : current);
    }
    document.addEventListener("visibilitychange", pauseRound);
    return () => document.removeEventListener("visibilitychange", pauseRound);
  }, []);

  useEffect(() => {
    if (!active) setPhase(current => current === "wait" || current === "catch" ? "start" : current);
  }, [active]);

  function press() {
    if (phase === "wait") {
      setPhase("early");
    } else if (phase === "catch") {
      const elapsed = Math.max(1, Math.round(performance.now() - startTime.current));
      setScore(elapsed);
      setBest(current => current === null ? elapsed : Math.min(current, elapsed));
      setPhase("result");
    } else {
      setPhase("wait");
    }
  }

  return <div className="reflex">
    <div className="reflex-grid">
      <div className="reflex-copy">
        <h3 className="arcade-game-title">Test your<br /> reflexes</h3>
        <p>Start a round, then press the pad as soon as it says <strong>Catch!</strong> Tap it or use Enter or Space.</p>
        <a href="/game-rentals" className="ink-link">See the physical games <Symbol name="down" size={19} /></a>
      </div>
      <div className="reaction-board" data-phase={phase}>
        <div className="reaction-lane" aria-hidden="true"><span className="baton" /></div>
        <div className="reaction-score" role="status" aria-live="polite">
          {phase === "result" ? <><strong>{score}<small> ms</small></strong><span>Reaction time</span></>
            : phase === "early" ? <><strong className="score-words">Too soon</strong><span>Wait for the signal before pressing.</span></>
            : phase === "wait" ? <strong className="score-words">Get ready</strong> : <><strong aria-hidden="true">—<small> ms</small></strong><span>{phase === "catch" ? "Press now." : "Reaction time"}</span></>}
        </div>
        <div className="reaction-console">
          <button type="button" className="reaction-button" onClick={press} onKeyDown={event => {
            if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
          }}>{labels[phase]}</button>
          <p className="reaction-best">Best this visit <strong>{best === null ? "—" : `${best} ms`}</strong></p>
        </div>
      </div>
    </div>
  </div>;
}
