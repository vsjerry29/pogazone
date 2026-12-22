import Link from "next/link";
import { Symbol } from "./art";

export function Signature() {
  return <div className="catch-board">
    <div className="catch-track" aria-hidden="true"><i /></div>
    <div className="catch-content">
      <div className="catch-score"><strong>Machine sales</strong><span>Ask for current specifications and availability.</span></div>
      <Link className="fold" href="/machine-sales/catch-the-baton#enquire">Request a quote <Symbol name="arrow" size={18} /></Link>
      <Link className="ink-link" href="/game-rentals/baton">Explore event rental</Link>
    </div>
  </div>;
}
