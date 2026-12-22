export type Group = "machines" | "games" | "stalls" | "events";
export type Offering = {
  slug: string;
  name: string;
  summary: string;
  highlights: readonly string[];
  availability: "core" | "request";
  image?: { src: string; alt: string };
};

const photo = (id: string, alt: string) => ({ src: `/media/games/${id}.webp`, alt });
const baton = photo("baton", "Illustrative catch the baton reflex game setup with falling yellow sticks");
const foosball = photo("foosball", "Illustrative commercial foosball game table");
const runner = photo("runner", "Illustrative screen-based movement game at an event");
const eventImage = { src: "/media/press-event.webp", alt: "Illustration of guests enjoying a group event game" };
const item = (slug: string, name: string, summary: string, highlights: readonly string[], availability: Offering["availability"] = "request", image?: Offering["image"]): Offering =>
  ({ slug, name, summary, highlights, availability, image });

export const groups: Record<Group, { name: string; heading: string; description: string; items: readonly Offering[] }> = {
  machines: {
    name: "Machine sales",
    heading: "Game machines for sale in India",
    description: "Enquire about Catch the Baton and foosball machines for gaming zones, resorts, cafés, events and recreation spaces. Based in Puducherry; delivery can be quoted for destinations across India.",
    items: [
      item("catch-the-baton", "Catch the Baton Machine", "A fast reaction challenge: players catch falling sticks before they reach the floor. Also known as Catch the Stick, this machine is suitable for amusement venues and event businesses.", ["Ask about the available model, baton count and speed settings.", "Confirm dimensions, electrical requirements and included accessories before ordering.", "Delivery, installation options, warranty and after-sales support are confirmed with your quotation."], "core", baton),
      item("foosball", "Foosball Table", "A tabletop football machine for fast head-to-head matches and doubles. Enquire about a table suited to commercial recreation, cafés, gaming zones or events.", ["Choose the table size and finish based on your space.", "Confirm materials, rods, player configuration and included accessories.", "We confirm the specific model, delivery options and warranty in your quotation."], "core", foosball),
    ],
  },
  games: {
    name: "Game rentals",
    heading: "Event game rentals in India",
    description: "Bring a competitive gaming corner to your event, from our Catch the Baton and foosball setups to skill challenges and digital experiences sourced on request.",
    items: [
      item("catch-the-baton", "Catch the Baton", "A crowd-friendly reflex challenge where players try to catch the randomly falling batons.", ["Fast individual rounds", "Works with a timed challenge or leaderboard", "Ask about the required floor space and power"], "core", baton),
      item("foosball", "Foosball", "Table football for head-to-head matches, doubles games and friendly tournaments.", ["Great for group participation", "Short matches or a tournament format", "Ask about table dimensions and access"], "core", foosball),
      item("sling-puck", "Fast Sling Puck", "Two players race to flick their wooden pucks through the centre gate.", ["Compact tabletop game", "Quick competitive rounds", "Easy rules for mixed-age guests"], "request", photo("sling-puck", "Players using an illustrative wooden sling puck board")),
      item("carrom", "Carrom", "A familiar tabletop accuracy challenge for casual play or team matches.", ["Drop-in play", "Tabletop setup", "Suitable for indoor lounges"], "request", photo("carrom", "Illustrative carrom board and striker")),
      item("jenga", "Jenga", "Take turns removing wooden blocks without toppling the tower.", ["Group-friendly", "Ask about standard or giant size", "Simple rules"], "request", photo("jenga", "Illustrative wooden stacking tower")),
      item("connect-four", "Connect Four", "Players compete to line up four discs before their opponent.", ["Quick two-player rounds", "Compact setup", "Ask about giant format"], "request", photo("connect-four", "Illustrative four-in-a-row game")),
      item("motion-runner", "Motion-Controlled Runner", "Move, duck and jump to navigate a digital obstacle course on a screen.", ["Camera-based body tracking", "No handheld controller needed in the proposed setup", "Confirm lighting, screen and movement space"], "request", runner),
      item("reaction-light", "Reaction Light Challenge", "Players respond to illuminated targets to test speed and coordination.", ["Short competitive rounds", "Score-based challenges", "Confirm equipment and power access"]),
      item("maze-challenge", "Wooden Maze Challenge", "Steer a ball through a maze using a control wheel. A satisfying test of patience and accuracy.", ["Mechanical skill challenge", "Compact event footprint", "Confirm model and dimensions"]),
      item("barrel-storm", "Tabletop Ring Target Challenge", "Aim small pieces towards a ring-shaped target on a portable wooden game board.", ["Accuracy-based play", "Compact tabletop format", "Confirm game rules and setup"]),
      item("plinko", "Plinko Drop Challenge", "Drop a disc through a field of pegs and see where it lands.", ["Quick turns", "Easy to understand", "Customize points rather than cash prizes"]),
      item("ring-toss", "Ring Toss", "Land rings on targets from a marked line to earn points.", ["Simple group or individual rounds", "Flexible indoor or outdoor setup", "Ask about available target sizes"]),
      item("balance-challenge", "Balance & Steady-Hand Challenge", "Navigate a physical balancing or steady-hand obstacle without losing control.", ["Skill-based rounds", "Compact format", "Ask about the available challenge"]),
      item("coin-challenge", "Coin Skill Challenge", "Guide or slide tokens toward scoring targets using precision and timing.", ["Fast rounds", "Tabletop format", "Confirm rules and equipment"]),
      item("ar-pose", "AR Pose Challenge", "Match an on-screen pose using body movement before time runs out.", ["Interactive screen experience", "Camera tracking", "Ask about custom event themes"]),
      item("voice-control", "Voice-Controlled Games", "Control an original screen game using your voice instead of a controller.", ["Microphone-based interaction", "Short playful rounds", "Confirm sound and venue requirements"]),
      item("vr", "Virtual Reality Games", "Explore interactive VR experiences with a suitable headset and supervised play area.", ["Ask about age suitability", "Confirm headset and game selection", "Allow space for supervised play"]),
    ],
  },
  stalls: {
    name: "Live stalls",
    heading: "Live experience stalls for events",
    description: "Guest experiences that create something to take home, from on-the-spot fridge magnets and mehendi to creative printing, photo experiences and artist-led activities.",
    items: [
      item("fridge-magnet", "Live Fridge Magnet Stall", "Guests can personalise a photo keepsake at the event and collect their own fridge magnet.", ["Instant event keepsakes", "Personalised photos and event designs", "Confirm magnet format, quantity and turnaround"], "core"),
      item("mehendi", "Mehendi Stall", "A dedicated mehendi artist station for guests at weddings, celebrations and community events.", ["Guest-friendly designs", "Ask about artist count and appointment flow", "Confirm materials and the event schedule"], "core"),
      item("charm-bar", "Charm & Keychain Bar", "Guests choose charms, beads and accessories to assemble a personalised bracelet or keychain.", ["Choose-your-own design", "Take-home accessory", "Confirm charm inventory and guest count"]),
      item("cap-customisation", "Live Cap Customisation", "Guests select designs or embroidered patches for their own personalised cap.", ["Patch selection station", "Personalised merchandise", "Confirm available cap styles and application method"]),
      item("button-badges", "Personalised Button Badges", "A live badge-making counter for custom artwork, guest names or photos.", ["Event-themed designs", "Physical take-home badges", "Confirm badge sizes and quantities"]),
      item("nfc-keychains", "NFC Keychain Stall", "Personalise a tap-to-share keychain with an agreed digital link or guest design.", ["Personalised keepsakes", "Link and device compatibility confirmed in advance", "Confirm programming and quantity"]),
      item("iron-on-patches", "Iron-On Patch Bar", "Choose decorative patches and personalise suitable bags, caps or clothing at the event.", ["Guest-led customisation", "Ask about garment compatibility", "Confirm patch and press setup"]),
      item("ai-caricature", "AI Caricature Photo Booth", "Take a guest photo and transform it into an original illustrated portrait for digital or printed delivery.", ["Choose a portrait style", "Ask about instant printing or digital sharing", "Use guest photos with consent"]),
      item("digital-caricature", "Live Digital Caricature", "An artist turns a guest's portrait into an expressive digital illustration.", ["Artist-led portrait session", "Ask about printed and digital formats", "Confirm artist capacity and delivery times"]),
      item("perfume-bar", "Perfume Blending Bar", "Guests explore fragrance samples and create a personal scent with an experienced operator.", ["Interactive scent selection", "Take-home personalised bottle", "Confirm safe product materials and fragrance options"]),
      item("bobblehead", "Personalised Bobbleheads", "Create a playful miniature figure using a guest photo and a custom base or theme.", ["Personalised photo souvenir", "Ask about character and body themes", "Confirm production time and materials"]),
      item("flipbook", "Flipbook Photo Booth", "Capture a short sequence of guest movements and turn it into a small printed flipbook.", ["Interactive photo capture", "Physical animated keepsake", "Confirm page count and printing capacity"]),
      item("lenticular", "Lenticular Photo Booth", "Create a photo card with an optical movement or depth effect when viewed from different angles.", ["Interactive printed keepsake", "Ask about available effects", "Confirm print workflow and event volume"]),
      item("temporary-tattoo", "Temporary Tattoo Stall", "An artist-led temporary body art station with a selection of designs.", ["Choose from available designs", "Confirm skin-safe materials and suitability", "Ask about artist staffing"]),
      item("face-painting", "Face Painting Stall", "Creative face painting for guests who want a colourful event experience.", ["Artist-led activity", "Confirm suitable cosmetic materials", "Ask about guest age groups and artist capacity"]),
      item("live-printing", "Live Merchandise Printing", "Personalise suitable event merchandise such as tote bags, mugs or T-shirts at a live counter.", ["Guest-selected designs", "Ask about product types and branding", "Confirm equipment, quantities and lead time"]),
      item("photo-booth", "Instant Photo Booth", "Capture event portraits or group photographs in a dedicated photo experience.", ["Ask about retro strips, prints or digital delivery", "Optional event-specific photo artwork", "Confirm backdrop and equipment"]),
      item("360-photo-booth", "360 Video Booth", "Capture a short rotating video experience for event guests.", ["Shareable short video", "Ask about platform and branding options", "Confirm supervised setup and space requirements"]),
    ],
  },
  events: {
    name: "Events",
    heading: "Entertainment for every event",
    description: "Create an interactive event zone with a mix of games, photo experiences and live creative stalls. Tell us your venue, date and guest count so we can confirm what can be arranged.",
    items: [
      item("corporate", "Corporate Event Entertainment", "Give colleagues a shared challenge at team celebrations, employee engagement days and family events.", ["Competitive games and group challenges", "Branded keepsakes and photo activities", "Ask about team sizes and venue logistics"], "core", eventImage),
      item("weddings", "Wedding Entertainment Stalls", "Give guests something fun to do and a personalised memory to take home between wedding celebrations.", ["Game corners for mixed-age guests", "Photo magnets, mehendi and creative experiences", "Confirm the celebration schedule and guest flow"], "core"),
      item("college-festivals", "College Festival Games", "Bring fast challenges and creative photo stalls to campus festivals and student events.", ["Short competitive rounds", "Interactive activations", "Confirm campus access and operating hours"], "core"),
      item("exhibitions", "Exhibition & Brand Activations", "Give visitors an interactive reason to stop, participate and discover your brand.", ["Skill challenges and live gifting", "Ask about branded artwork and giveaways", "Confirm floor area and attendee volumes"], "core"),
      item("birthdays", "Birthday Party Entertainment", "Mix games, photos and creative activities for a memorable birthday celebration.", ["Activities for different age groups", "Personalised souvenirs", "Confirm age suitability and available space"], "core"),
      item("private-parties", "Private Party Games & Stalls", "Create a casual drop-in experience or a friendly tournament for your guests.", ["Select a mix of activities", "Ask about indoor and outdoor options", "Confirm travel and setup logistics"], "core"),
      item("event-agencies", "Event Agency Partnerships", "Enquire about supplying entertainment zones for event organisers and agencies across India.", ["Combine games and live stalls in one brief", "Discuss repeat bookings and agency requirements", "Confirm availability, logistics and responsibilities"], "core"),
    ],
  },
};

export const groupKeys = Object.keys(groups) as Group[];
export const isGroup = (value: string): value is Group => groupKeys.includes(value as Group);
export const getOffering = (group: Group, slug: string) => groups[group].items.find(x => x.slug === slug);
export const offerPath = (group: Group, slug?: string) => `/${group}${slug ? `/${slug}` : ""}`;
export const allPaths = ["/", "/gallery", ...groupKeys.flatMap(group => [offerPath(group), ...groups[group].items.map(x => offerPath(group, x.slug))])];
