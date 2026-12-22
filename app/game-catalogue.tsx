"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Symbol } from "./art";
import { catalogue, type Game } from "./content";
import { gamePhotos } from "./game-photos";

const primaryCategory = Math.max(0, catalogue.findIndex(item => item.id === "trending"));

type Frame = { current: Game; previous: Game | null };

function GamePhoto({ game }: { game: Game }) {
  const [frame, setFrame] = useState<Frame>({ current: game, previous: null });

  useEffect(() => {
    if (game.id === frame.current.id) return;
    const photo = gamePhotos[game.id];
    function show() {
      setFrame(({ current }) => ({ current: game, previous: current }));
    }
    if (!photo) {
      show();
      return;
    }
    const preload = new window.Image();
    preload.onload = show;
    preload.onerror = show;
    preload.src = photo.src;
    return () => {
      preload.onload = null;
      preload.onerror = null;
    };
  }, [game, frame.current.id]);


  return <figure className="exhibit" data-preview={frame.current.id}>
    <div className="exhibit-window">
      {[frame.previous, frame.current].map(item => {
        if (!item) return null;
        const asset = gamePhotos[item.id];
        const current = item.id === frame.current.id;
        return <div key={item.id} className={current ? "exhibit-frame current-frame" : "exhibit-frame"} aria-hidden={!current}>
          {asset
            ? <Image src={asset.src} alt={current ? asset.alt : ""} fill unoptimized />
            : <div className="exhibit-unavailable"><p>{item.name}</p><span>Ask us for setup details</span></div>}
        </div>;
      })}
    </div>
    <figcaption className="exhibit-caption">
      <span aria-live="polite">{frame.current.name}</span>
    </figcaption>
  </figure>;
}

export function GameCatalogue({ selected, toggleGame }: {
  selected: readonly Game[];
  toggleGame: (game: Game) => void;
}) {
  const [category, setCategory] = useState(primaryCategory);
  const [preview, setPreview] = useState<Game>(catalogue[primaryCategory].games[0]);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const exhibit = useRef<HTMLDivElement>(null);

  function selectCategory(index: number) {
    if (index === category) return;
    setCategory(index);
    setPreview(catalogue[index].games[0]);
  }

  function switchWithKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = catalogue.length;
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    selectCategory(next);
    tabs.current[next]?.focus();
  }

  function openPreview(game: Game, pointer: boolean) {
    setPreview(game);
    if (!pointer || !window.matchMedia("(max-width: 680px) and (hover: none)").matches) return;
    const view = exhibit.current;
    if (view && view.getBoundingClientRect().top < -view.offsetHeight * .32) {
      view.scrollIntoView({ block: "start" });
    }
  }

  return <section className="catalogue" id="games" aria-labelledby="games-title">
    <div className="wrap">
      <h2 id="games-title">Games &amp; stalls</h2>
      <div className="game-tabs" role="tablist" aria-label="Activity categories">
        {catalogue.map((item, index) => <button key={item.id} ref={node => { tabs.current[index] = node; }} id={`tab-${item.id}`} role="tab" type="button" aria-selected={category === index}
          aria-controls={`panel-${item.id}`} tabIndex={category === index ? 0 : -1} onClick={() => selectCategory(index)} onKeyDown={event => switchWithKeys(event, index)}>{item.name}</button>)}
      </div>
      {catalogue.map((item, index) => <div className="game-panel" key={item.id} role="tabpanel" aria-labelledby={`tab-${item.id}`} id={`panel-${item.id}`} hidden={category !== index}>
        {category === index && <div ref={exhibit} className="exhibit-shell"><GamePhoto game={preview} /></div>}
        <div className="game-index">
          <ul className="game-list" role="list">
          {item.games.map(game => {
            const checked = selected.some(choice => choice.id === game.id);
            return <li className="game-row" key={game.id}>
              <button className="preview-game" type="button" aria-pressed={preview.id === game.id}
                onPointerMove={event => { if (event.pointerType === "mouse" && preview.id !== game.id) setPreview(game); }}
                onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setPreview(game); }}
                onClick={event => openPreview(game, event.detail > 0)}>{game.name}{game.availability === "request" && <span className="catalogue-request">On request</span>}</button>
              <button className="shortlist-game" type="button" aria-label={`Shortlist ${game.name}`} aria-pressed={checked}
                onClick={() => toggleGame(game)}><Symbol name={checked ? "check" : "plus"} size={20} /></button>
            </li>;
          })}
          </ul>
          {category === index && <div className="game-details"><p>{preview.description}</p>{preview.path && <Link className="ink-link" href={preview.path}>View details <Symbol name="arrow" size={16}/></Link>}</div>}
        </div>
      </div>)}
      <div className="catalogue-links"><Link className="ink-link" href="/games">All game rentals <Symbol name="arrow" size={16}/></Link><Link className="ink-link" href="/stalls">All live stalls <Symbol name="arrow" size={16}/></Link></div><p className="catalogue-note">Catch the Baton, Foosball, live fridge magnets and mehendi are our core event offerings. Activities marked On request need sourcing and availability confirmation. Images show example setups.</p>
      <div className="selection-bar">
        <p aria-live="polite">{selected.length === 1 ? "1 activity shortlisted" : `${selected.length} activities shortlisted`}</p>
        <a className="strike" href="#booking">Plan your event <span><Symbol name="arrow" size={20} /></span></a>
      </div>
    </div>
  </section>;
}

