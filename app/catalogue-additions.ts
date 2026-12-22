import type { Photo } from "./programme";

type Profile = {
  name: string;
  copy: string;
  instructions: string;
  events: readonly string[];
  photo: Photo;
  category: string;
  service: "game-rentals" | "live-stalls";
  seoTitle?: string;
};

const photo = (id: string, alt: string): Photo => ({ src: `/media/games/${id}.webp`, alt });
const game = (id: string, name: string, copy: string, instructions: string, events: readonly string[], alt: string, category = "Carnival Games", seoTitle?: string): [string, Profile] =>
  [id, { name, copy, instructions, events, photo: photo(id, alt), category, service: "game-rentals", seoTitle }];
const stall = (id: string, name: string, copy: string, instructions: string, events: readonly string[], alt: string, category: string): [string, Profile] =>
  [id, { name, copy, instructions, events, photo: photo(id, alt), category, service: "live-stalls" }];

export const catalogueProfiles: Record<string, Profile> = Object.fromEntries([
  game("ring-toss", "Ring Toss", "Aim rope rings at upright pegs in a quick carnival accuracy challenge.", "Stand behind the line and take turns tossing rings. Count the rings that land around a peg.", ["College festivals", "Birthdays", "Private celebrations"], "Rope rings and wooden pegs on a ring toss board"),
  game("knock-the-can", "Knock the Can", "A carnival target game with stacked cans and soft throwing balls.", "Throw the supplied balls from the marked line to knock down the stack. Count the fallen cans after each turn.", ["College festivals", "Corporate events", "Birthdays"], "Stacked metal cans and soft balls at a carnival game stall"),
  game("ball-in-bucket", "Ball in Bucket", "A simple toss challenge built around landing balls in open buckets.", "Toss a ball into a bucket from the starting line. Keep score by successful landings or assign different buckets a point value.", ["Birthdays", "Weddings", "College festivals"], "Open metal buckets with yellow and black game balls"),
  game("bottle-up", "Bottle Up", "A careful coordination challenge to stand a bottle upright using a suspended ring.", "Guide the ring around the bottle neck using the string, then lift gently to stand the bottle upright. The operator explains the setup before each turn.", ["College festivals", "Corporate events", "Exhibitions"], "A ring on a string beside a bottle on a sloped game board"),
  game("mini-basketball", "Mini Basketball", "A compact hoop challenge for quick shooting rounds.", "Take a set number of shots at the hoop from the marked position. Count successful baskets or play against a timer.", ["College festivals", "Corporate events", "Birthdays"], "Small basketball hoop with orange balls on a compact shooting lane"),
  game("buzz-wire", "Buzz Wire", "A steady-hand challenge tracing a winding metal track.", "Move the handheld loop along the wire without touching it. A buzzer signals contact; try to reach the end with fewer touches.", ["Corporate events", "Exhibitions", "College festivals"], "A handheld loop tracing a winding metal buzz wire"),
  game("balloon-target", "Balloon Target Challenge", "A bright carnival target activity with supervised throwing turns.", "Under operator supervision, aim at the balloon targets from the marked line. Count hits over an agreed number of throws. Confirm the safe throwing setup in advance.", ["College festivals", "Exhibitions", "Private celebrations"], "Coloured balloons arranged on a carnival target board", "Carnival Games"),
  game("jenga", "Jenga & Giant Jenga", "Stack and steady wooden blocks, with a giant-format option available on request.", "Take turns removing one block and placing it on top. The player who topples the tower ends the round. Ask which size can be sourced.", ["Corporate events", "Weddings", "Private celebrations"], "A guest removing a block from a giant wooden Jenga tower", "Board Games", "Jenga & Giant Jenga for Events in India"),
  game("mini-bowling", "Mini Bowling", "A compact bowling lane for guests to take turns aiming at the pins.", "Roll the ball down the lane toward the pins. Count how many fall, reset the pins and compare turns.", ["Birthdays", "Corporate events", "College festivals"], "A miniature wooden bowling lane with pins and a small ball"),
  game("cornhole", "Cornhole", "A beanbag tossing game with angled boards and a scoring hole.", "Take turns tossing beanbags toward the board. Score for bags on the board or through the hole using the rules agreed for your event.", ["Weddings", "Corporate events", "Private celebrations"], "A wooden cornhole board and fabric beanbags on a lawn"),
  stall("face-painting", "Face Painting", "An artist-led station for colourful, personalised face designs.", "Choose a design from the artist’s available options. The artist applies suitable cosmetic paint; confirm age guidance and materials before the event.", ["Birthdays", "College festivals", "Private celebrations"], "An artist painting a butterfly design on a guest’s cheek", "Artistry"),
  stall("temporary-tattoo", "Temporary Tattoos", "A temporary body-art station with a choice of decorative designs.", "Select a design and suitable placement with the artist. Application depends on the chosen product; confirm skin suitability and materials in advance.", ["College festivals", "Corporate events", "Birthdays"], "A temporary tattoo artist applying a design to a guest’s forearm", "Artistry"),
  stall("keychain-making", "Keychain Making", "Guests assemble personalised keychains from charms and rings at a craft counter.", "Choose a keyring and charms, arrange the pieces, then attach them with the operator’s help. Confirm materials and quantities for your guest list.", ["Weddings", "Corporate events", "Private celebrations"], "A guest using pliers to assemble a charm keychain", "Keepsakes"),
  stall("button-badges", "Badge Making", "A live counter for creating personalised round button badges.", "Pick an available design or supply artwork in advance. The operator assembles and presses the badge for the guest to take away.", ["College festivals", "Corporate events", "Exhibitions"], "A button badge press surrounded by finished colourful badges", "Keepsakes"),
  stall("bracelet-making", "Bracelet Making", "A hands-on bead and bracelet craft station for personalised keepsakes.", "Choose beads and arrange a pattern, then thread them onto the supplied cord with help from the host. Confirm available materials in advance.", ["Weddings", "Birthdays", "Private celebrations"], "A guest threading colourful beads to make a bracelet", "Keepsakes"),
  stall("pot-painting", "Pot Painting", "A creative painting counter for decorating terracotta pots.", "Select a pot and paint a design with the supplied materials. Ask about drying time, protective coverings and take-home arrangements.", ["Corporate events", "Birthdays", "Private celebrations"], "A guest painting a patterned terracotta pot with a brush", "Artistry"),
  stall("live-caricature", "Live Caricature", "A live artist draws an expressive portrait of a guest during the event.", "Sit for a short portrait session while the artist sketches. Confirm the drawing format, turnaround and number of artists for your event.", ["Weddings", "Corporate events", "Exhibitions"], "A live artist sketching a humorous portrait on paper", "Artistry"),
  stall("instant-photo-prints", "Instant Photo Prints", "A print counter turns guest photographs into physical keepsakes.", "Choose a guest photo and available print format with the operator, then collect the print. Confirm capture, consent and printing arrangements in advance.", ["Weddings", "Corporate events", "Private celebrations"], "A compact photo printer producing glossy guest photo prints", "Photo Experiences"),
]);
