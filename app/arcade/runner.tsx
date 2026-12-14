"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Symbol } from "../art";
import { Stage } from "./stage";

type Phase = "idle" | "running" | "paused" | "over";
type Obstacle = { lane: number; distance: number };
type Track = { lane: number; position: number; jump: number; next: number; time: number; cleared: number; obstacles: Obstacle[] };

const width = 640;
const height = 358;
const spawn = [1, 2, 0, 2, 1, 0, 1, 2, 0];
const ink = "#10100e";
const yellow = "#ffdc18";
const paper = "#f4f0e4";
const fresh = (): Track => ({ lane: 1, position: 1, jump: 0, next: .52, time: 0, cleared: 0, obstacles: [] });

function draw(canvas: HTMLCanvasElement, track: Track, reduced: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const horizon = 71;
  const depth = (progress: number) => Math.pow(Math.max(0, 1 - progress), 1.48);
  const laneX = (lane: number, z: number) => width / 2 + (lane - 1) * (30 + 143 * z);
  const groundY = (z: number) => horizon + 246 * z;
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = yellow;
  ctx.beginPath();
  ctx.moveTo(254, horizon);
  ctx.lineTo(386, horizon);
  ctx.lineTo(619, height);
  ctx.lineTo(21, height);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  for (const split of [-.5, .5]) {
    ctx.beginPath();
    ctx.moveTo(laneX(1 + split, 0), horizon);
    ctx.lineTo(laneX(1 + split, 1.1), height);
    ctx.stroke();
  }

  for (let line = 0; line < 10; line++) {
    const z = depth((line / 10 - (reduced ? 0 : track.time * .83 % 1) + 1) % 1);
    ctx.fillStyle = "#10100e38";
    ctx.fillRect(laneX(-.5, z), groundY(z), 90 + 429 * z, 1 + 5 * z);
  }

  for (const obstacle of [...track.obstacles].reverse()) {
    const z = depth(obstacle.distance);
    const x = laneX(obstacle.lane, z);
    const y = groundY(z);
    const span = 7 + 63 * z;
    const tall = 5 + 42 * z;
    ctx.fillStyle = ink;
    ctx.fillRect(x - span / 2, y - tall, span, tall);
    ctx.strokeStyle = paper;
    ctx.lineWidth = 1 + 3 * z;
    ctx.beginPath();
    ctx.moveTo(x - span * .31, y - tall * .32);
    ctx.lineTo(x - span * .13, y - tall * .75);
    ctx.moveTo(x + span * .08, y - tall * .32);
    ctx.lineTo(x + span * .26, y - tall * .75);
    ctx.stroke();
  }

  const x = laneX(track.position, 1);
  const y = groundY(1) - 95 * Math.sin(Math.PI * Math.max(0, track.jump) / .72);
  const stride = track.jump > 0 ? 6 : reduced ? 0 : Math.sin(track.time * 27) * 12;
  ctx.fillStyle = "#10100e55";
  ctx.beginPath();
  ctx.ellipse(x, groundY(1) + 3, 23, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 8;
  ctx.strokeStyle = ink;
  ctx.beginPath();
  ctx.moveTo(x, y - 28);
  ctx.lineTo(x - 10 - stride, y - 2);
  ctx.moveTo(x, y - 28);
  ctx.lineTo(x + 10 + stride, y - 2);
  ctx.stroke();
  ctx.fillStyle = paper;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(x - 16, y - 59, 32, 33, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(x + 1, y - 69, 11, 0, Math.PI * 2);
  ctx.fill();
}

export function Runner() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const track = useRef<Track>(fresh());
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const target = canvas.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    draw(target, track.current, reduced);
    if (phase !== "running") return;

    let last = performance.now();
    let tick = 0;
    let visibleScore = -1;
    function advance(now: number) {
      const run = track.current;
      const dt = Math.min((now - last) / 1000, .04);
      last = now;
      run.time += dt;
      run.jump = Math.max(0, run.jump - dt);
      run.position += (run.lane - run.position) * Math.min(1, dt * 19);
      run.next -= dt;
      if (run.next <= 0) {
        const lane = spawn[(run.cleared + run.obstacles.length) % spawn.length];
        run.obstacles.push({ lane, distance: 1 });
        run.next = Math.max(.49, 1.04 - run.time * .011);
      }

      const speed = .65 + Math.min(.65, run.time * .018);
      for (const obstacle of run.obstacles) obstacle.distance -= dt * speed;
      const passed = run.obstacles.filter(obstacle => obstacle.distance <= 0);
      for (const obstacle of passed) {
        const airborne = run.jump > .14 && run.jump < .59;
        if (Math.abs(obstacle.lane - run.position) < .42 && !airborne) {
          draw(target, run, reduced);
          setPhase("over");
          return;
        }
        run.cleared++;
      }
      run.obstacles = run.obstacles.filter(obstacle => obstacle.distance > 0);
      const total = Math.floor(run.time * 10) + run.cleared * 5;
      if (total !== visibleScore) {
        visibleScore = total;
        setScore(total);
      }
      draw(target, run, reduced);
      tick = requestAnimationFrame(advance);
    }

    function pause() {
      setPhase("paused");
    }
    function visibility() {
      if (document.hidden) pause();
    }

    tick = requestAnimationFrame(advance);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(tick);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [phase]);

  function play() {
    if (phase === "running") {
      setPhase("paused");
      return;
    }
    if (phase !== "paused") {
      track.current = fresh();
      setScore(0);
    }
    setPhase("running");
  }

  function shift(direction: number) {
    if (phase === "running") track.current.lane = Math.max(0, Math.min(2, track.current.lane + direction));
  }

  function jump() {
    if (phase === "running" && track.current.jump === 0) track.current.jump = .72;
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (phase !== "running" || event.repeat) return;
    if (event.key === "ArrowLeft" || event.key === "a") shift(-1);
    else if (event.key === "ArrowRight" || event.key === "d") shift(1);
    else if (event.key === "ArrowUp" || event.key === "w") jump();
    else return;
    event.preventDefault();
  }

  const label = { idle: "Start run", running: "Pause", paused: "Resume", over: "Play again" }[phase];
  const status = { idle: "Ready to run.", running: "Run in progress.", paused: "Run paused.", over: `Run over. Final score ${score}.` }[phase];

  return <Stage title="Endless Runner" instructions="Change lanes or jump over hurdles. Use the buttons, Left and Right arrows to steer, and Up to jump."
    score={`Score ${score}`} status={status} onKeyDown={keyboard}
    controls={<>
      <div className="lane-buttons" role="group" aria-label="Runner controls">
        <button className="arcade-key" type="button" aria-disabled={phase !== "running"} onClick={() => shift(-1)}>Left</button>
        <button className="arcade-key" type="button" aria-disabled={phase !== "running"} onClick={jump}>Jump</button>
        <button className="arcade-key" type="button" aria-disabled={phase !== "running"} onClick={() => shift(1)}>Right</button>
      </div>
      <button className="strike dark-strike" type="button" onClick={play}>{label} <span><Symbol name="arrow" size={17} /></span></button>
    </>}
  >
    <div className="arcade-field runner-field">
      <canvas ref={canvas} width={width} height={height} aria-label="A three-lane track with hurdles" />
    </div>
  </Stage>;
}
