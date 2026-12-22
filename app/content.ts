import { groups, type Offering } from "./offerings";

export type Game = {
  id: string;
  name: string;
  description: string;
  availability: "primary" | "request";
  path?: string;
};

export type Category = { id: string; name: string; games: readonly [Game, ...Game[]] };

const extraGame = (offer: Offering): Game => ({ id: offer.slug, name: offer.name, description: offer.summary, availability: offer.availability === "core" ? "primary" : "request", path: "/games/" + offer.slug });
const extraStall = (offer: Offering): Game => ({ id: "stall-" + offer.slug, name: offer.name, description: offer.summary, availability: offer.availability === "core" ? "primary" : "request", path: "/stalls/" + offer.slug });

export const catalogue: readonly [Category, ...Category[]] = [
  {
    id: "table", name: "Board Games",
    games: [
      { id: "sling-puck", path: "/games/sling-puck", name: "Fast Sling Puck", description: "Race to flick your pucks through the centre gate.", availability: "request" },
      { id: "carrom", path: "/games/carrom", name: "Carrom", description: "Use the striker to pocket your coins before your opponent.", availability: "request" },
      { id: "jenga", path: "/games/jenga", name: "Jenga", description: "Pull a block and restack it without toppling the tower.", availability: "request" },
      { id: "connect-four", path: "/games/connect-four", name: "Connect Four", description: "Drop a disc and try to line up four in a row.", availability: "request" },
    ],
  },
  {
    id: "digital", name: "Digital Games",
    games: [
      { id: "runner", path: "/games/motion-runner", name: "Motion-controlled runner games", description: "Dodge obstacles in an endless runner on a TV. A camera tracks your movements as you step side to side and jump.", availability: "request" },
      ...groups.games.items.filter(offer => ["ar-pose", "voice-control", "vr"].includes(offer.slug)).map(extraGame),
    ],
  },
  {
    id: "trending", name: "Trending Games",
    games: [
      { id: "baton", path: "/games/catch-the-baton", name: "Catch the Baton", description: "React as the batons drop and catch them before they hit the floor.", availability: "primary" },
      { id: "foosball", path: "/games/foosball", name: "Foosball", description: "Grab the handles for a head-to-head match or team up for doubles.", availability: "primary" },
    ],
  },
  {
    id: "skill", name: "Skill Challenges",
    games: [
      extraGame(groups.games.items.find(offer => offer.slug === "reaction-light")!),
      ...groups.games.items.filter(offer => ["maze-challenge", "barrel-storm", "plinko", "ring-toss", "balance-challenge", "coin-challenge"].includes(offer.slug)).map(extraGame),
    ],
  },
  {
    id: "stalls", name: "Live Stalls",
    games: [
      extraStall(groups.stalls.items[0]),
      ...groups.stalls.items.slice(1).map(extraStall),
    ],
  },
];

export const eventTypes = [
  { slug: "corporate", name: "Corporate gatherings", copy: "Give colleagues a shared challenge between sessions or a team tournament at the evening social." },
  { slug: "college-festivals", name: "College festivals", copy: "Run quick rounds between acts or let players work their way through an all-day competition." },
  { slug: "exhibitions", name: "Exhibitions", copy: "Give visitors a reason to stop at your stand, with short rounds designed for a busy show floor." },
  { slug: "weddings", name: "Weddings", copy: "Give guests from both sides a reason to mingle between ceremonies or during the reception." },
  { slug: "private-parties", name: "Private parties", copy: "Set up casual drop-in play or build a friendly tournament into the party." },
  { slug: "birthdays", name: "Birthday parties", copy: "Create a fun activity corner and personalised keepsakes for your guests." },
  { slug: "event-agencies", name: "Event agency partnerships", copy: "Combine live stalls and games in a single entertainment brief." },
] as const;

