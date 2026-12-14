import type { KeyboardEventHandler, ReactNode } from "react";

export function Stage({ title, instructions, children, controls, score, status, onKeyDown }: {
  title: string;
  instructions: string;
  children: ReactNode;
  controls: ReactNode;
  score: string;
  status: string;
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
}) {
  return <div className="arcade-stage" onKeyDown={onKeyDown}>
    <div className="arcade-intro">
      <h3 className="arcade-game-title">{title}</h3>
      <p>{instructions}</p>
    </div>
    <div className="arcade-machine">
      <div className="arcade-meter"><span>{score}</span><p role="status">{status}</p></div>
      {children}
      <div className="arcade-controls">{controls}</div>
    </div>
  </div>;
}

export const lanes = ["Left", "Centre", "Right"] as const;

export function LaneButtons({ name, value, disabled, action }: {
  name: string;
  value?: number;
  disabled?: boolean;
  action: (index: number) => void;
}) {
  return <div className="lane-buttons" role="group" aria-label={name}>
    {lanes.map((lane, index) => <button className="arcade-key" key={lane} type="button" aria-pressed={value === undefined ? undefined : value === index}
      aria-disabled={disabled} onClick={() => { if (!disabled) action(index); }}>{lane}</button>)}
  </div>;
}
