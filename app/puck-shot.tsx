"use client";

import { useState, type CSSProperties } from "react";
import { Symbol } from "./art";

const targets = [72, 84, 61, 78];

export function PuckShot() {
  const [power, setPower] = useState(55);
  const [round, setRound] = useState(0);
  const [landing, setLanding] = useState<number | null>(null);
  const target = targets[round % targets.length];
  const error = landing === null ? null : Math.abs(landing - target);
  const result = error === null ? "" : error <= 3 ? "Bullseye!" : error <= 9 ? "In the ring." : landing < target ? "Short of the target." : "Past the target.";

  function play() {
    if (landing !== null) {
      setRound(current => current + 1);
      setLanding(null);
      return;
    }

    setLanding(Math.round(Math.pow(power / 100, 1.36) * 100));
  }

  return <section className="play" id="puck" aria-labelledby="play-title">
    <div className="wrap play-grid">
      <div className="play-copy">
        <h2 id="play-title">Puck shot</h2>
        <p>Set the power and shoot. Try to stop the puck in the centre of the target.</p>
      </div>
      <div className="puck-table">
        <div className="puck-lane" aria-hidden="true">
          <div className="puck-track">
            <div className="puck-target" data-hit={error !== null && error <= 3} style={{ left: `${target}%` }} />
            <div className="puck-travel" data-shot={landing !== null} style={{ "--travel": `${landing ?? 0}%` } as CSSProperties}><span /></div>
          </div>
          <span className="puck-hash hash-a" /><span className="puck-hash hash-b" />
        </div>
        <div className="puck-console">
          <div className="power">
            <p className="sr-only" id="puck-target-position">The target is at {target}% of the lane.</p>
            <div><label htmlFor="power">Shot power</label><output htmlFor="power">{power}%</output></div>
            <input id="power" type="range" aria-describedby="puck-target-position" min="10" max="100" value={power} disabled={landing !== null} onChange={event => setPower(Number(event.target.value))} />
          </div>
          <button className="strike dark-strike" type="button" onClick={play}>{landing === null ? "Shoot puck" : "Next shot"} <span><Symbol name="arrow" size={18} /></span></button>
          <p className="puck-result" role="status">{result}</p>
        </div>
      </div>
    </div>
  </section>;
}
