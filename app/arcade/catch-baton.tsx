"use client";

import { useEffect, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Symbol } from "../art";
import { LaneButtons, lanes, Stage } from "./stage";

const length = 5;
type Phase = "idle" | "ready" | "drop" | "verdict" | "done";

export function CatchBaton() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [round, setRound] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [lane, setLane] = useState(1);
  const [caught, setCaught] = useState(0);
  const [message, setMessage] = useState("Catch five falling batons.");
  const windowMs = 1120 - round * 75;

  function start() {
    setAttempt(value => value + 1);
    setRound(0);
    setCaught(0);
    setLane(Math.floor(Math.random() * 3));
    setPhase("ready");
    setMessage("Watch the rails.");
  }

  useEffect(() => {
    if (phase === "idle" || phase === "done") return;
    const timer = window.setTimeout(() => {
      if (phase === "ready") {
        setPhase("drop");
        setMessage(`${lanes[lane]} baton dropping!`);
      } else if (phase === "drop") {
        setMessage("Missed the drop.");
        setPhase("verdict");
      } else if (round === length - 1) {
        setPhase("done");
        setMessage(`Round complete. ${caught} of ${length} caught.`);
      } else {
        setRound(round + 1);
        setLane((lane + 1 + Math.floor(Math.random() * 2)) % 3);
        setMessage("Watch the rails.");
        setPhase("ready");
      }
    }, phase === "ready" ? 640 + Math.random() * 700 : phase === "drop" ? windowMs : 680);
    return () => window.clearTimeout(timer);
  }, [phase, round, lane, caught, windowMs, attempt]);

  function catchBaton(index: number) {
    if (phase !== "ready" && phase !== "drop") return;
    const hit = phase === "drop" && index === lane;
    setCaught(current => current + Number(hit));
    setMessage(hit ? "Caught!" : phase === "ready" ? "Too early." : "Wrong lane.");
    setPhase("verdict");
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const index = ["1", "2", "3"].indexOf(event.key);
    if (index < 0 || event.repeat) return;
    event.preventDefault();
    catchBaton(index);
  }

  return <Stage title="Catch the Baton" instructions="Catch the dropping baton in its lane. Tap a lane or press 1, 2 or 3. Early catches count as misses."
    onKeyDown={keyboard} score={`Caught ${caught} / ${length}`} status={message}
    controls={<>
      <LaneButtons name="Catch lane" disabled={phase === "idle" || phase === "done" || phase === "verdict"} action={catchBaton} />
      <button className="strike dark-strike" type="button" onClick={start}>{phase === "idle" ? "Start round" : phase === "done" ? "Play again" : "Restart round"} <span><Symbol name="arrow" size={17} /></span></button>
    </>}
  >
    <div className="arcade-field catch-field" aria-hidden="true" data-phase={phase} data-caught={message === "Caught!"}>
      {lanes.map((name, index) => <div className="catch-channel" key={name} data-hot={index === lane && (phase === "drop" || phase === "verdict")} style={{ "--drop-time": `${windowMs}ms` } as CSSProperties}>
        <i /><span>{index + 1}</span>
      </div>)}
    </div>
  </Stage>;
}
