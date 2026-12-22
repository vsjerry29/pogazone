import { catalogue } from "./content";
import { gamePhotos } from "./game-photos";
import { groups, offerPath, type Offering } from "./offerings";
import { catalogueProfiles } from "./catalogue-additions";
import { cataloguePhotos } from "./catalogue-photos";

export type Photo = { src: string; alt: string; position?: string };
export type Experience = { id: string; name: string; copy: string; category: string; service: "game-rentals" | "live-stalls"; availability: "primary" | "request"; photo?: Photo; detail: string; highlights?: readonly string[]; additional?: boolean; instructions?: string; events?: readonly string[]; seoTitle?: string };

export const photos = {
  hero: { src: "/media/editorial-play.webp", alt: "Two guests share a lively moment over a foosball table", position: "57% 45%" },
  mehendi: { src: "/media/editorial-mehendi.webp", alt: "A mehendi artist applies a floral design to a guest's palm", position: "55% 49%" },
  magnets: { src: "/media/editorial-magnets.webp", alt: "Hands arrange photo keepsakes on a live magnet-making worktop" },
  social: { src: "/media/editorial-social.webp", alt: "Guests gather around a wooden tabletop game at an indoor social" },
  courtyard: { src: "/media/editorial-courtyard.webp", alt: "Wedding guests play carrom in a sunlit courtyard", position: "50% 55%" },
  machine: { src: "/media/editorial-machine.webp", alt: "Illustrative foosball table in a sunlit venue" },
  baton: { src: "/media/machine-baton.webp", alt: "Illustrative full view of a freestanding baton-drop game" },
  foosball: { src: "/media/machine-foosball.webp", alt: "Illustrative full view of a foosball table" },
} satisfies Record<string, Photo>;

const gameDetails: Record<string, string> = {
  baton: "A player steps up to the drop zone and reacts as batons release. Run individual turns, or compare catches to see who takes the round.",
  foosball: "Players control rows of figures with the side handles. Set up a quick head-to-head or play doubles for a team challenge.",
  "sling-puck": "Each side uses an elastic band to send pucks through the same narrow gate. The first player to clear their side wins.",
  carrom: "Players flick a striker across the board, aiming to pocket their coins in the corners.",
  jenga: "Take turns sliding a block out and restacking it on top. The challenge gets tighter with each move.",
  "connect-four": "Two players take turns dropping discs. Build a line of four while blocking your opponent's next move.",
  runner: "A TV shows the game and a camera tracks the player. Move side to side and jump to avoid obstacles. Confirm the playable space with us when enquiring.",
};

const startingExperiences: Experience[] = [
  ...[...catalogue].reverse().flatMap(category => category.games.map(game => ({
    id: game.id, name: game.name, copy: game.description, category: category.name, service: "game-rentals" as const, availability: game.availability,
    photo: gamePhotos[game.id]!, detail: gameDetails[game.id],
  }))),
  { id: "fridge-magnets", name: "Fridge Magnets", copy: "Turn a photo or a design into a keepsake guests can take home.", category: "Keepsakes", service: "live-stalls", availability: "primary", photo: photos.magnets, detail: "Guests stop at a live station to choose or personalise a design. Tell us about the event theme and what you would like guests to take home." },
  { id: "mehendi", name: "Mehendi", copy: "A live henna station with designs applied by hand.", category: "Artistry", service: "live-stalls", availability: "primary", photo: photos.mehendi, detail: "Guests can choose a design and sit with an artist as it is applied. Share your preferred style and guest count so we can discuss the format and queue." },
];

const gameId = (slug: string) => ({ "catch-the-baton": "baton", "motion-runner": "runner" }[slug] ?? slug);
const stallId = (slug: string) => slug === "fridge-magnet" ? "fridge-magnets" : slug;
const digital = new Set(["ar-pose", "voice-control", "vr"]);
const keepsakes = new Set(["charm-bar", "cap-customisation", "button-badges", "nfc-keychains", "iron-on-patches", "bobblehead", "live-printing"]);
const stallArtistry = new Set(["perfume-bar", "temporary-tattoo", "face-painting", "digital-caricature"]);
const publishedExperiences = [
  ...groups.games.items.map(item => ({ item, id: gameId(item.slug), service: "game-rentals" as const, category: digital.has(item.slug) ? "Digital Games" : "Skill Challenges" })),
  ...groups.stalls.items.map(item => ({ item, id: stallId(item.slug), service: "live-stalls" as const, category: keepsakes.has(item.slug) ? "Keepsakes" : stallArtistry.has(item.slug) ? "Artistry" : "Photo Experiences" })),
];

const existingExperiences: Experience[] = [
  ...startingExperiences.map(experience => ({ ...experience, highlights: publishedExperiences.find(entry => entry.id === experience.id && entry.service === experience.service)?.item.highlights })),
  ...publishedExperiences.filter(entry => !startingExperiences.some(item => item.id === entry.id && item.service === entry.service)).map(({ item, id, service, category }) => ({
    id, name: item.name, copy: item.summary, category, service, availability: item.availability === "core" ? "primary" as const : "request" as const,
    photo: item.image ?? cataloguePhotos[id], detail: "", highlights: item.highlights, additional: true,
  })),
];

// Enrich existing entries in place to retain their published URLs and saved plans.
// New activities use the same catalogue, planner and static route pipeline.
export const experiences: Experience[] = [
  ...existingExperiences.map(experience => {
    const profile = catalogueProfiles[experience.id];
    if (experience.id === "fridge-magnets") return { ...experience, instructions: "Choose a photo or design with the host, personalise it and collect the finished magnet. Confirm print quantities and turnaround in advance.", events: ["Weddings", "Corporate events", "Private celebrations"] };
    if (experience.id === "mehendi") return { ...experience, instructions: "Choose a design with the artist and sit while it is applied. Allow time for the henna to dry and confirm suitable materials with the artist.", events: ["Weddings", "Private celebrations", "Birthdays"] };
    return profile ? { ...experience, ...profile, detail: profile.instructions, additional: false } : experience;
  }),
  ...Object.entries(catalogueProfiles).filter(([id]) => !existingExperiences.some(item => item.id === id)).map(([id, profile]) => ({
    id, ...profile, detail: profile.instructions, availability: "request" as const,
  })),
];

export const experienceUrl = (item: Experience) => "/" + item.service + "/" + item.id;
export const availabilityLabel = (item: Experience) => item.availability === "primary" ? item.service === "live-stalls" ? "Core live stall" : "Core game" : "On request";
export function getExperience(id: string) { return experiences.find(item => item.id === id)!; }
export function featuredExperience(id: string) {
  const experience = getExperience(id);
  return { ...experience, photo: gamePhotos[id] ?? experience.photo! };
}

export function publishedMachine(id: string): Offering | undefined {
  return groups.machines.items.find(item => item.slug === id);
}

export type Machine = {
  id: string; name: string; game: string; photo: Photo; copy: string; operation: string;
  photoVerified?: boolean; verifiedSpecifications?: readonly { label: string; value: string }[];
};
// Populate verification fields only from the actual model's approved product information.
export const machines: Machine[] = [
  { id: "catch-the-baton", name: "Catch the Baton", game: "baton", photo: photos.baton, copy: "A freestanding reaction game that puts timing and hand-eye coordination to the test.", operation: "An overhead unit releases batons for a player to catch inside the play area." },
  { id: "foosball", name: "Foosball", game: "foosball", photo: photos.foosball, copy: "A physical table-football game for head-to-head matches and doubles.", operation: "Side rods move the figures across the pitch and rotate to strike the ball." },
];

export const services = [
  { id: "game-rentals", name: "Game Rentals", copy: "Quick rounds, head-to-head matches and team tournaments.", photo: featuredExperience("sling-puck").photo },
  { id: "live-stalls", name: "Live Stalls", copy: "Hands-on stations where guests can make something or take a moment.", photo: photos.magnets },
  { id: "machine-sales", name: "Machine Sales", copy: "Bring a permanent play station to your venue.", photo: photos.machine },
] as const;

export const occasions = [
  { id: "corporate-events", name: "Corporate events", copy: "Short, shareable rounds for offsites, socials and team get-togethers.", advice: "Place a quick-play station near the break area, or schedule a foosball doubles tournament once the main programme ends.", photo: photos.social, picks: ["foosball", "baton", "fridge-magnets"] },
  { id: "weddings", name: "Weddings", copy: "Give both sides a reason to meet between ceremonies.", advice: "Pair one drop-in game with a quieter keepsake or mehendi station so guests can take part at their own pace.", photo: photos.courtyard, picks: ["mehendi", "fridge-magnets", "foosball"] },
  { id: "college-festivals", name: "College festivals", copy: "Walk-up challenges that keep the crowd moving between acts.", advice: "Use quick individual turns to keep a busy queue moving, with a separate head-to-head table for longer rounds.", photo: featuredExperience("foosball").photo, picks: ["baton", "foosball", "sling-puck"] },
  { id: "exhibitions", name: "Exhibitions", copy: "Give people a hands-on reason to stop at your stand.", advice: "Tell us about your stand footprint and visitor flow. Short turns and a clear waiting area work well when people are moving between stands.", photo: featuredExperience("runner").photo, picks: ["baton", "runner", "fridge-magnets"] },
  { id: "birthdays", name: "Birthdays", copy: "Drop-in play and keepsakes for a guest list with mixed ages.", advice: "Match the games to your guest age range and the space at your venue. A tabletop station can run alongside the main activity.", photo: featuredExperience("jenga").photo, picks: ["jenga", "connect-four", "fridge-magnets"] },
  { id: "private-celebrations", name: "Private celebrations", copy: "A few friendly rounds, or a full activity area for your party.", advice: "Set aside one spot for friendly competition and another for an activity guests can join at their own pace.", photo: featuredExperience("carrom").photo, picks: ["carrom", "foosball", "mehendi"] },
  { id: "event-agencies", name: "Event agency partnerships", copy: "Combine games and live stalls in a single brief for your clients.", advice: "Share venue access, setup windows and the audience size. We can discuss staffing, logistics and repeat bookings for your events.", photo: photos.social, picks: ["baton", "foosball", "fridge-magnets"] },
];

export function recommendedFor(occasion: (typeof occasions)[number]): Experience[] {
  const selected = occasion.picks.map(getExperience);
  const matches = experiences.filter(item => item.events?.includes(occasion.name) && !occasion.picks.includes(item.id));
  return [...selected, ...matches];
}

export const galleryItems = [
  { name: "Carrom", photo: photos.courtyard },
  { name: "Live mehendi", photo: photos.mehendi },
  { name: "Catch the Baton", photo: featuredExperience("baton").photo },
  { name: "Fridge magnets", photo: photos.magnets },
  { name: "Connect Four", photo: featuredExperience("connect-four").photo },
];

// Add only photographs approved for publication and confirmed to depict a Pogazone event.
export const verifiedEventGallery: { name: string; photo: Photo }[] = [];

export const routePaths = ["/", "/events", "/gallery", "/play", "/privacy", ...services.map(item => "/" + item.id), ...experiences.map(experienceUrl), ...machines.map(item => "/machine-sales/" + item.id), ...occasions.map(item => "/events/" + item.id)];
export const legacyRoutes = new Map<string, string>([
  ["/games", "/game-rentals"], ["/stalls", "/live-stalls"], ["/machines", "/machine-sales"],
  ["/events/corporate", "/events/corporate-events"], ["/events/private-parties", "/events/private-celebrations"],
  ...groups.games.items.map(item => [offerPath("games", item.slug), "/game-rentals/" + gameId(item.slug)] as const),
  ...groups.stalls.items.map(item => [offerPath("stalls", item.slug), "/live-stalls/" + stallId(item.slug)] as const),
  ...groups.machines.items.map(item => [offerPath("machines", item.slug), "/machine-sales/" + item.slug] as const),
]);
