"use client";

import { useEffect, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Symbol } from "../art";
import { LaneButtons, Stage } from "./stage";

const maxShots = 5;
type Phase = "idle" | "playing" | "shot" | "done";

export function Foosball() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [aim, setAim] = useState(1);
  const [keeper, setKeeper] = useState(1);
  const [shots, setShots] = useState(0);
  const [goals, setGoals] = useState(0);
  const [hit, setHit] = useState(false);
  const [message, setMessage] = useState("Find a gap in the goal.");

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setInterval(() => setKeeper(value => (value + 1) % 3), 690 - shots * 53);
    return () => window.clearInterval(timer);
  }, [phase, shots]);

  useEffect(() => {
    if (phase !== "shot") return;
    const timer = window.setTimeout(() => {
      const done = shots === maxShots;
      setPhase(done ? "done" : "playing");
      setMessage(done ? `Final score. ${goals} of ${maxShots} goals.` : hit ? "Goal! Line up the next shot." : "Saved. Try another lane.");
    }, 490);
    return () => window.clearTimeout(timer);
  }, [phase, shots, goals, hit]);

  function play() {
    if (phase === "shot") return;
    if (phase === "idle" || phase === "done") {
      setShots(0);
      setGoals(0);
      setAim(1);
      setKeeper(1);
      setPhase("playing");
      setMessage("Aim away from the keeper.");
      return;
    }

    const goal = keeper !== aim;
    setHit(goal);
    setShots(value => value + 1);
    setGoals(value => value + Number(goal));
    setMessage(goal ? "Goal!" : "Saved!");
    setPhase("shot");
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const { key } = event;
    if (key === "ArrowLeft" || key === "ArrowRight") {
      if (phase !== "playing") return;
      event.preventDefault();
      setAim(value => (value + (key === "ArrowLeft" ? 2 : 1)) % 3);
    } else if (key.toLowerCase() === "f" && !event.repeat) {
      event.preventDefault();
      play();
    }
  }

  return <Stage title="Foosball Challenge" instructions="Pick a lane with the buttons or arrow keys, then shoot with the button or F. You have five shots."
    score={`Goals ${goals} / ${maxShots}`} status={message} onKeyDown={keyboard}
    controls={<>
      <LaneButtons name="Aim at goal" value={aim} disabled={phase !== "playing"} action={setAim} />
      <button className="strike dark-strike" type="button" onClick={play} aria-disabled={phase === "shot"}>{phase === "idle" ? "Start match" : phase === "done" ? "Play again" : "Shoot"} <span><Symbol name="arrow" size={17} /></span></button>
    </>}
  >
    <div className="arcade-field foos-field" aria-hidden="true" data-phase={phase} data-goal={hit && phase === "shot"} style={{ "--aim": aim, "--keeper": keeper } as CSSProperties}>
      <div className="foos-net"><span /><span /><span /></div>
      <div className="foos-keeper"><i /></div>
      <div className="foos-midfield" />
      <div className="foos-target" />
      <div className="foos-ball" />
    </div>
  </Stage>;
}
