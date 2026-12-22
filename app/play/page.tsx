import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { FinalEnquiry, TextLink } from "../ui";

const Arcade = dynamic(() => import("../arcade/arcade").then(module => module.Arcade));

export const metadata: Metadata = {
  title: "Play a Demo",
  description: "Play Pogazone’s free arcade demos, including Catch the Baton, Foosball, Sling Puck and Endless Runner.",
  alternates: { canonical: "/play" },
};

export default function PlayPage() {
  return <main id="main" className="play-page" tabIndex={-1}><div className="wrap index-title"><h1>Play a Demo</h1><TextLink href="/game-rentals">Explore game rentals</TextLink></div><Arcade /><FinalEnquiry /></main>;
}
