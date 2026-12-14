"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Symbol } from "./art";
import { catalogue, type Game } from "./content";
import { gamePhotos } from "./game-photos";

const primaryCategory = Math.max(0, catalogue.findIndex(item => item.games.some(game => game.availability === "primary")));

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

  const photo = gamePhotos[frame.current.id];

  return <figure className="exhibit" data-preview={frame.current.id}>
    <div className="exhibit-window">
      {[frame.previous, frame.current].map(item => {
        if (!item) return null;
        const asset = gamePhotos[item.id];
        const current = item.id === frame.current.id;
        return <div key={item.id} className={current ? "exhibit-frame current-frame" : "exhibit-frame"} aria-hidden={!current}>
          {asset
            ? <Image src={asset.src} alt={current ? asset.alt : ""} fill unoptimized />
            : <div className="exhibit-unavailable"><p>{item.name}</p><span>Reference photo unavailable</span></div>}
        </div>;
      })}
    </div>
    <figcaption className="exhibit-caption">
      <span aria-live="polite">{frame.current.name}</span>
      {photo && (photo.kind === "ai" || photo.label) && <small className="exhibit-label">{photo.kind === "ai" ? "AI-generated illustration" : photo.label}</small>}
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
      <h2 id="games-title">Game catalogue</h2>
      <div className="game-tabs" role="tablist" aria-label="Game categories">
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
                onClick={event => openPreview(game, event.detail > 0)}>{game.name}</button>
              <button className="shortlist-game" type="button" aria-label={`Shortlist ${game.name}`} aria-pressed={checked}
                onClick={() => toggleGame(game)}><Symbol name={checked ? "check" : "plus"} size={20} /></button>
            </li>;
          })}
          </ul>
          {category === index && <div className="game-details"><p>{preview.description}</p></div>}
        </div>
      </div>)}
      <p className="catalogue-note">Catch the Baton and Foosball are our main offerings. Board games are available on request. All bookings are subject to availability confirmation.</p>
      <div className="selection-bar">
        <p aria-live="polite">{selected.length === 1 ? "1 game shortlisted" : `${selected.length} games shortlisted`}</p>
        <a className="strike" href="#booking">Plan your event <span><Symbol name="arrow" size={20} /></span></a>
      </div>
      <details className="photo-credits" id="photo-credits">
        <summary>Photo credits <Symbol name="plus" size={17} /></summary>
        <p>Images show reference setups. Photographs are cropped and colour graded.</p>
        <ul role="list">
          {catalogue.flatMap(item => item.games).map(game => {
            const photo = gamePhotos[game.id];
            if (photo?.kind !== "reference") return null;
            return <li key={game.id}>
              <strong>{game.name}</strong>
              <span><a href={photo.source} target="_blank" rel="noreferrer">{photo.title}</a> by {photo.artist} <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></span>
            </li>;
          })}
        </ul>
      </details>
    </div>
  </section>;
}
