export type GameCategory = "team" | "individual";

export interface Game {
  id: string;
  name: string;
  description: string;
  url: string;
  category: GameCategory;
}

export const GAMES: Game[] = [
  // Team-based games (one team vs another)
  {
    id: "codenames",
    name: "Codenames Online",
    description: "Browser word-association team game with custom rooms.",
    url: "https://www.codenamesgame.com/play-online",
    category: "team",
  },
  {
    id: "crowdparty",
    name: "CrowdParty",
    description: "Browser party/team games suited for work events and offsites.",
    url: "https://crowdparty.app/",
    category: "team",
  },
  {
    id: "game-together",
    name: "Game Together",
    description: "Browser game hub with trivia, drawing, and GeoGuessr-style options.",
    url: "https://game-together.com/",
    category: "team",
  },
  {
    id: "gamebuddies",
    name: "GameBuddies",
    description: "Browser-only party game site with trivia, drawing, deduction, and word games.",
    url: "https://gamebuddies.io/",
    category: "team",
  },
  // Individual games (free for all)
  {
    id: "city-guesser",
    name: "City Guesser",
    description: "GeoGuessr-like location guessing using video; browser-based with multiplayer rooms.",
    url: "https://virtualvacation.us/multiplayer",
    category: "individual",
  },
  {
    id: "openguessr",
    name: "OpenGuessr",
    description: "Free browser geography guessing with multiplayer.",
    url: "https://www.openguessr.com/multiplayer",
    category: "individual",
  },
  {
    id: "worldguessr",
    name: "WorldGuessr",
    description: "GeoGuessr-style browser game with multiplayer modes.",
    url: "https://www.worldguessr.com/",
    category: "individual",
  },
  {
    id: "skribbl",
    name: "skribbl.io",
    description: "Fast browser drawing-and-guessing game with private rooms.",
    url: "https://skribbl.io/",
    category: "individual",
  },
  {
    id: "gartic-phone",
    name: "Gartic Phone",
    description: "Telephone + drawing party game in the browser.",
    url: "https://garticphone.com/",
    category: "individual",
  },
  {
    id: "gartic-io",
    name: "Gartic.io",
    description: "Classic draw-and-guess game with custom rooms.",
    url: "https://gartic.io/?language=en",
    category: "individual",
  },
  {
    id: "jklm",
    name: "JKLM.fun",
    description: "Browser party game hub with quick room-based games.",
    url: "https://jklm.fun/",
    category: "individual",
  },
];

export const CATEGORY_LABELS: Record<GameCategory, string> = {
  team: "Team vs Team",
  individual: "Free for All",
};

export const CATEGORY_COLORS: Record<GameCategory, { bg: string; text: string; border: string }> = {
  team: {
    bg: "bg-primary/10",
    text: "text-primary",
    border: "border-primary/30",
  },
  individual: {
    bg: "bg-accent/10",
    text: "text-accent",
    border: "border-accent/30",
  },
};
