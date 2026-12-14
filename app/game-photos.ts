type GamePhoto = { src: string; alt: string };

export const gamePhotos: Partial<Record<string, GamePhoto>> = {
  "sling-puck": { src: "/media/games/sling-puck.webp", alt: "Players flick wooden discs toward the centre gate of a tabletop sling puck board" },
  "carrom": { src: "/media/games/carrom.webp", alt: "A hand lines up a striker among the coins on a wooden carrom board" },
  "jenga": { src: "/media/games/jenga.webp", alt: "A hand removes a block from a small wooden tower" },
  "connect-four": { src: "/media/games/connect-four.webp", alt: "A player drops a red disc into a yellow tabletop Connect Four grid" },
  "runner": { src: "/media/games/runner.webp", alt: "A player steps sideways in front of a TV and body-tracking camera" },
  "baton": { src: "/media/games/baton.webp", alt: "A player reaches to catch a yellow baton dropped from an overhead rail" },
  "foosball": { src: "/media/games/foosball.webp", alt: "Two players grip opposing handles on a black and yellow foosball table" },
};
