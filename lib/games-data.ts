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
    name: "Codenames",
    description: "Give one-word clues to help your team guess secret words while avoiding the other team's words.",
    url: "https://codenames.game/",
    category: "team",
  },
  {
    id: "drawasaurus",
    name: "Drawasaurus",
    description: "Online Pictionary-style game where teams guess what their teammate is drawing.",
    url: "https://www.drawasaurus.org/",
    category: "team",
  },
  {
    id: "spyfall",
    name: "Spyfall",
    description: "Deduce the spy among your group by asking clever questions about a secret location.",
    url: "https://spyfall.adrianocola.com/",
    category: "team",
  },
  {
    id: "wavelength",
    name: "Wavelength",
    description: "Teams compete to read each other's minds on a psychic wavelength spectrum.",
    url: "https://wavelength.zone/",
    category: "team",
  },
  {
    id: "fake-artist",
    name: "Fake Artist",
    description: "Draw together while trying to identify the imposter who doesn't know the subject.",
    url: "https://fake-artist.herokuapp.com/",
    category: "team",
  },
  // Individual games (free for all)
  {
    id: "skribbl",
    name: "skribbl.io",
    description: "Free-for-all drawing and guessing game where the fastest guesser wins points.",
    url: "https://skribbl.io/",
    category: "individual",
  },
  {
    id: "gartic",
    name: "Gartic Phone",
    description: "Hilarious telephone game mixing drawing and guessing in a chain.",
    url: "https://garticphone.com/",
    category: "individual",
  },
  {
    id: "geoguessr",
    name: "GeoGuessr",
    description: "Compete to guess locations around the world using Google Street View clues.",
    url: "https://www.geoguessr.com/",
    category: "individual",
  },
  {
    id: "kahoot",
    name: "Kahoot!",
    description: "Fast-paced trivia quiz where everyone competes to answer questions correctly and quickly.",
    url: "https://kahoot.it/",
    category: "individual",
  },
  {
    id: "among-us",
    name: "Among Us",
    description: "Social deduction game where crewmates complete tasks while imposters try to sabotage.",
    url: "https://www.innersloth.com/games/among-us/",
    category: "individual",
  },
  {
    id: "typeracer",
    name: "TypeRacer",
    description: "Race against others by typing quotes as fast and accurately as possible.",
    url: "https://play.typeracer.com/",
    category: "individual",
  },
  {
    id: "jackbox",
    name: "Jackbox Party Packs",
    description: "Collection of party games playable on phones with hilarious social prompts.",
    url: "https://www.jackboxgames.com/",
    category: "individual",
  },
  {
    id: "chess",
    name: "Lichess",
    description: "Free chess platform for friendly matches or tournaments.",
    url: "https://lichess.org/",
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
