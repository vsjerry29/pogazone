export type Game = {
  id: string;
  name: string;
  description: string;
  availability: "primary" | "request";
};

export type Category = { id: string; name: string; games: readonly [Game, ...Game[]] };

export const catalogue: readonly [Category, ...Category[]] = [
  {
    id: "table", name: "Board Games",
    games: [
      { id: "sling-puck", name: "Fast Sling Puck", description: "Race to flick your pucks through the centre gate.", availability: "request" },
      { id: "carrom", name: "Carrom", description: "Use the striker to pocket your coins before your opponent.", availability: "request" },
      { id: "jenga", name: "Jenga", description: "Pull a block and restack it without toppling the tower.", availability: "request" },
      { id: "connect-four", name: "Connect Four", description: "Drop a disc and try to line up four in a row.", availability: "request" },
    ],
  },
  {
    id: "digital", name: "Digital Games",
    games: [
      { id: "runner", name: "Motion-controlled runner games", description: "Dodge obstacles in an endless runner on a TV. A camera tracks your movements as you step side to side and jump.", availability: "request" },
    ],
  },
  {
    id: "trending", name: "Trending Games",
    games: [
      { id: "baton", name: "Catch the Baton", description: "React as the batons drop and catch them before they hit the floor.", availability: "primary" },
      { id: "foosball", name: "Foosball", description: "Grab the handles for a head-to-head match or team up for doubles.", availability: "primary" },
    ],
  },
];
