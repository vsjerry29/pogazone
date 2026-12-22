"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Reflex } from "./reflex";
import { CatchBaton } from "./catch-baton";
import { Foosball } from "./foosball";
import { SlingPuck } from "./sling-puck";
import { Runner } from "./runner";
import { PuckShot } from "../puck-shot";
import "./reflex.css";
import "./puck.css";
import "./arcade.css";

const games = [
  { id: "reflex", title: "Test Your Reflex" },
  { id: "baton", title: "Catch the Baton", component: CatchBaton },
  { id: "foosball", title: "Foosball Challenge", component: Foosball },
  { id: "sling", title: "Sling Puck", component: SlingPuck },
  { id: "runner", title: "Endless Runner", component: Runner },
  { id: "puck-shot", title: "Puck Shot" },
] as const;

export function Arcade() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const length = games.length;
    const next = { ArrowRight: (index + 1) % length, ArrowLeft: (index - 1 + length) % length, Home: 0, End: length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return <section className="arcade" id="puck" aria-labelledby="arcade-title">
    <div className="wrap">
      <h2 id="arcade-title" className="sr-only">Arcade games</h2>
      <div className="arcade-tabs" role="tablist" aria-label="Demo games">
        {games.map((game, index) => <button key={game.id} id={`arcade-tab-${game.id}`} ref={element => { tabs.current[index] = element; }}
          type="button" role="tab" aria-selected={selected === index} aria-controls={`arcade-${game.id}`}
          tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={event => move(event, index)}>{game.title}</button>)}
      </div>
      {games.map((game, index) => {
        const active = selected === index;
        return <div className="arcade-panel" key={game.id} id={`arcade-${game.id}`} role="tabpanel" aria-labelledby={`arcade-tab-${game.id}`} hidden={!active}>
          {game.id === "reflex" ? <Reflex active={active} />
            : game.id === "puck-shot" ? <PuckShot />
            : active && <game.component />}
        </div>;
      })}
    </div>
  </section>;
}
