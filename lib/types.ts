export type MediaKind = "movie" | "series" | "anime" | "documentary";

export interface Scene {
  id: string;
  timestamp: string;
  description: string;
}

export interface CastMember {
  name: string;
  character: string;
  /** TMDB profile path, e.g. "/abc.jpg" */
  profile?: string | null;
}

export interface Movie {
  id: string;
  title: string;
  originalTitle?: string;
  year: number;
  kind: MediaKind;
  genres: string[];
  director: string;
  cast: CastMember[];
  plot: string;
  /** TMDB poster path */
  poster: string;
  /** TMDB backdrop path */
  backdrop: string;
  /** YouTube id for the trailer */
  trailer?: string;
  rating: number;
  runtime: number;
  scenes: Scene[];
  dialogues: string[];
  emotions: string[];
  visualTags: string[];
  objects: string[];
  locations: string[];
}

export interface SearchResult {
  movie: Movie;
  /** 0-100 confidence score */
  score: number;
  /** Clues from the query that matched this movie */
  matchedClues: string[];
}

export interface ConversationTurn {
  role: "user" | "ai";
  text: string;
}

export interface MemoryAnalysis {
  reliable: string[];
  uncertain: string[];
  questions: string[];
}
