type PhotoBase = { src: string; alt: string; label?: string };
type GamePhoto = PhotoBase & (
  | { kind: "reference"; title: string; source: string; artist: string; license: string; licenseUrl: string }
  | { kind: "ai" }
);

export const gamePhotos: Partial<Record<string, GamePhoto>> = {
  "sling-puck": {
    "kind": "reference",
    "src": "/media/games/sling-puck.webp",
    "alt": "Two players flick wooden discs through the centre gate of a green sling-puck board",
    "title": "Passe-Trappe!",
    "source": "https://www.flickr.com/photos/55849279@N00/4396570079",
    "artist": "Willow&Monk",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "carrom": {
    "kind": "reference",
    "src": "/media/games/carrom.webp",
    "alt": "A hand lines up a striker among the coins on a wooden carrom board",
    "title": "Carrom - flying shot",
    "source": "https://www.flickr.com/photos/89103431@N00/2483213459",
    "artist": "Sanath's",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "jenga": {
    "kind": "reference",
    "src": "/media/games/jenga.webp",
    "alt": "Close-up of a player pulling a wooden block from a tabletop Jenga tower",
    "title": "Careful now",
    "source": "flickr",
    "artist": "Dyroc",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "connect-four": {
    "kind": "reference",
    "src": "/media/games/connect-four.webp",
    "alt": "A player placing a disc into a yellow tabletop Connect Four grid",
    "title": "Connect-four.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Connect-four.jpg",
    "artist": "Jonathan Kellenberg from Seattle, WA",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "runner": {
    "kind": "reference",
    "src": "/media/games/runner.webp",
    "alt": "A player raises his arm to play a camera-tracked game on a freestanding television",
    "title": "Geekement Correct 009.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Geekement_Correct_009.jpg",
    "artist": "Laurent Gébeau from France",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "label": "TV-based motion play reference"
  },
  "baton": {
    "kind": "ai",
    "src": "/media/games/baton.webp",
    "alt": "AI-generated illustration of a player reaching to catch a yellow baton dropped from an overhead rail"
  },
  "foosball": {
    "kind": "reference",
    "src": "/media/games/foosball.webp",
    "alt": "Two people lean over a foosball table and work the handles",
    "title": "Foosball Players 02",
    "source": "https://www.flickr.com/photos/54259492@N00/6039289452",
    "artist": "Tom Hilton",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  }
};
