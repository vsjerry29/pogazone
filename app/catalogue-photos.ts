import type { Photo } from "./programme";

const descriptions: Record<string, string> = {
  "reaction-light": "A hand reaches for a lit target on a reaction challenge table",
  "maze-challenge": "A steel ball rests in a wooden maze with side controls",
  "barrel-storm": "A guest aims a ring at a wooden tabletop target",
  plinko: "A disc drops through the pegs of a wooden Plinko board",
  "balance-challenge": "A metal loop is guided along a tabletop wire challenge",
  "coin-challenge": "A guest slides tokens towards a circular tabletop target",
  "ar-pose": "A guest matches a silhouette on a motion-tracking screen",
  "voice-control": "A guest uses a microphone to interact with a screen game",
  vr: "A guest wears a virtual reality headset and holds two controllers",
  "charm-bar": "A guest chooses charms and beads at a personalised accessory bar",
  "cap-customisation": "A guest selects an embroidered patch for a black cap",
  "nfc-keychains": "A personalised acrylic keychain sits beside a phone",
  "iron-on-patches": "A small heat press applies embroidered patches to a canvas tote",
  "ai-caricature": "A guest previews an illustrated portrait on a tablet",
  "digital-caricature": "An artist draws a guest portrait with a digital stylus",
  "perfume-bar": "A guest tests a fragrance strip beside glass perfume bottles",
  bobblehead: "Personalised miniature bobblehead figures on a display",
  flipbook: "Hands turn the pages of a printed photo flipbook",
  lenticular: "A hand tilts a textured lenticular portrait card",
  "live-printing": "An operator uses a heat press to print a canvas tote",
  "photo-booth": "An enclosed photo booth displays a portrait and printed photo strips",
  "360-photo-booth": "Guests pose on a circular video platform with a camera arm",
};

export const cataloguePhotos: Record<string, Photo> = Object.fromEntries(
  Object.entries(descriptions).map(([id, alt]) => [id, { src: "/media/catalogue/" + id + ".webp", alt }])
);
