"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Symbol } from "../art";
import { Stage } from "./stage";

const starts = [50, 26, 73, 34, 64];

export function SlingPuck() {
  const [shot, setShot] = useState(0);
  const [angle, setAngle] = useState(0);
  const [power, setPower] = useState(65);
  const [points, setPoints] = useState(0);
  const [fired, setFired] = useState(false);
  const [settled, setSettled] = useState(false);
  const [message, setMessage] = useState("Send the puck through the gate.");
  const start = starts[shot];
  const crossing = start + angle;
  const clears = power >= 50 && Math.abs(crossing - 50) <= 8;
  const destination = power < 50 ? 79 - power * .5 : clears ? Math.max(12, 55 - power / 2) : 52;
  const targetX = power < 50 ? start + angle * (79 - destination) / 29 : clears ? crossing + angle * .42 : crossing;
  const done = fired && settled && shot === starts.length - 1;

  useEffect(() => {
    if (!fired || settled) return;
    const timer = window.setTimeout(() => {
      setSettled(true);
      setMessage(shot === starts.length - 1 ? `Final score. ${points} of ${starts.length} through the gate.` : clears ? "Through the gate!" : power < 50 ? "Short of the gate." : "Clipped the rail.");
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 545);
    return () => window.clearTimeout(timer);
  }, [fired, settled, shot, points, clears, power]);

  function launch() {
    if (!fired) {
      setFired(true);
      setPoints(value => value + Number(clears));
      setMessage("Puck on the move.");
    } else if (settled) {
      setFired(false);
      setSettled(false);
      setAngle(0);
      if (done) {
        setShot(0);
        setPoints(0);
        setPower(65);
      } else {
        setShot(value => value + 1);
      }
      setMessage("Line up the gate.");
    }
  }

  return <Stage title="Sling Puck" instructions="Set the angle and pull back far enough to clear the centre gate. You have five pucks."
    score={`Cleared ${points} / ${starts.length}`} status={message}
    controls={<>
      <div className="arcade-sliders">
        <div><label htmlFor="sling-angle">Angle</label><output htmlFor="sling-angle">{angle}°</output><input id="sling-angle" type="range" min={-34} max={34} value={angle} disabled={fired} onChange={event => setAngle(Number(event.target.value))} /></div>
        <div><label htmlFor="sling-power">Pull back</label><output htmlFor="sling-power">{power}%</output><input id="sling-power" type="range" min={10} max={100} value={power} disabled={fired} onChange={event => setPower(Number(event.target.value))} /></div>
      </div>
      <button className="strike dark-strike" type="button" onClick={launch} aria-disabled={fired && !settled}>{done ? "Play again" : fired ? "Next puck" : "Release puck"} <span><Symbol name="arrow" size={17} /></span></button>
    </>}
  >
    <div className="arcade-field sling-field" data-fired={fired} data-cleared={fired && clears} style={{ "--start": start, "--crossing": Math.max(5, Math.min(95, crossing)), "--destination": destination, "--landing-x": Math.max(5, Math.min(95, targetX)), "--gate-y": Math.max(destination, 51), "--gate-x": power < 50 ? targetX : crossing } as CSSProperties} aria-hidden="true">
      <div className="sling-gate" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d={`M${start} 79 L${crossing} 50`} /></svg>
      <div className="sling-band" />
      <div className="sling-disc" />
    </div>
  </Stage>;
}
