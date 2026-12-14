export type Game = {
  id: string;
  name: string;
  format: string;
  description: string;
  image: string;
  alt: string;
  theme: "sky" | "lime";
};

export const games: readonly [Game, ...Game[]] = [
  {
    id: "baton", name: "Catch the Baton", format: "Reaction-speed challenge",
    description: "Read the drop and catch the baton before it hits the floor. Run it as a quick turn between sessions or give guests a score to chase throughout the event.",
    image: "/media/baton.webp", alt: "A player reaches for a dropping baton under violet event lights", theme: "sky",
  },
  {
    id: "foosball", name: "Foosball", format: "Multiplayer table football",
    description: "Take the handles and play for goals. Organise head-to-head rounds or pair guests up for doubles.",
    image: "/media/foosball.webp", alt: "Blue and cream foosball figures lined up on chrome rods", theme: "lime",
  },
];

export const events = [
  { name: "Corporate gatherings", description: "Give colleagues a quick shared challenge at an offsite, between conference sessions or during the evening social." },
  { name: "College festivals", description: "Set up drop-in rounds between acts or keep a running tournament open throughout the day." },
  { name: "Exhibitions", description: "Give visitors a reason to stop and take a turn, with short rounds that fit a busy show floor." },
  { name: "Weddings", description: "Let guests from both sides get to know each other over a game between ceremonies or during the reception." },
  { name: "Private parties", description: "Keep the games open for casual rematches or make a friendly tournament part of the party." },
] as const;

export const steps = [
  { title: "Share the brief", description: "Tell us the date, location, event type and expected turnout." },
  { title: "Choose your setup", description: "We discuss game choices, space, access and how rounds will fit your schedule." },
  { title: "Confirm the booking", description: "Agree the setup and timings with us before the event." },
] as const;
