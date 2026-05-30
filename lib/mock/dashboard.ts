import { MOVIES } from "./movies";

export interface HistoryEntry {
  id: string;
  query: string;
  date: string;
  resolved: boolean;
  movieId?: string;
}

export const HISTORY: HistoryEntry[] = [
  { id: "h1", query: "Un homme revit la même journée encore et encore", date: "2026-05-29", resolved: true, movieId: "groundhog-day" },
  { id: "h2", query: "Voyage dans le temps avec une voiture", date: "2026-05-28", resolved: true, movieId: "back-to-the-future" },
  { id: "h3", query: "Professeur de chimie qui devient criminel", date: "2026-05-27", resolved: true, movieId: "breaking-bad" },
  { id: "h4", query: "Une fille piégée dans un monde d'esprits", date: "2026-05-25", resolved: true, movieId: "spirited-away" },
  { id: "h5", query: "Un film avec une grande vague sur une autre planète", date: "2026-05-24", resolved: true, movieId: "interstellar" },
  { id: "h6", query: "Dessin animé avec une comète et deux ados", date: "2026-05-22", resolved: false },
];

export const FAVORITE_IDS = [
  "interstellar",
  "parasite",
  "your-name",
  "blade-runner-2049",
  "breaking-bad",
  "demon-slayer",
];

export const FAVORITES = FAVORITE_IDS.map((id) => MOVIES.find((m) => m.id === id)!).filter(Boolean);

export const RECOMMENDATIONS = [
  { reason: "Parce que vous aimez la science-fiction cérébrale", ids: ["inception", "interstellar", "dark", "blade-runner-2049"] },
  { reason: "Inspiré de vos recherches sur les boucles temporelles", ids: ["groundhog-day", "edge-of-tomorrow", "palm-springs"] },
  { reason: "Animes acclamés à découvrir", ids: ["spirited-away", "your-name", "attack-on-titan", "demon-slayer"] },
].map((row) => ({
  reason: row.reason,
  movies: row.ids.map((id) => MOVIES.find((m) => m.id === id)!).filter(Boolean),
}));

export const TOP_GENRES = [
  { name: "Science-fiction", weight: 88 },
  { name: "Drame", weight: 72 },
  { name: "Animation", weight: 64 },
  { name: "Thriller", weight: 51 },
  { name: "Aventure", weight: 43 },
];

/* ---------------- Admin mock data ---------------- */

export const ADMIN_STATS = {
  users: 48213,
  searches: 1284907,
  successful: 1173284,
  get successRate() {
    return Math.round((this.successful / this.searches) * 100);
  },
  avgResponseMs: 820,
};

export const SEARCHES_PER_DAY = [
  { day: "Lun", value: 142 },
  { day: "Mar", value: 168 },
  { day: "Mer", value: 155 },
  { day: "Jeu", value: 201 },
  { day: "Ven", value: 248 },
  { day: "Sam", value: 312 },
  { day: "Dim", value: 287 },
];

export interface UnfoundQuery {
  id: string;
  query: string;
  date: string;
  attempts: number;
}

export const UNFOUND_QUERIES: UnfoundQuery[] = [
  { id: "u1", query: "Film d'horreur dans un sous-marin avec une créature transparente", date: "2026-05-29", attempts: 7 },
  { id: "u2", query: "Animation des années 90 avec un robot rouge géant et un enfant", date: "2026-05-29", attempts: 5 },
  { id: "u3", query: "Une femme détective dans une ville sous la neige permanente", date: "2026-05-28", attempts: 12 },
  { id: "u4", query: "Documentaire sur une montagne que personne n'a escaladée", date: "2026-05-27", attempts: 4 },
  { id: "u5", query: "Comédie où tout le monde oublie un personnage chaque jour", date: "2026-05-26", attempts: 9 },
];

export interface ModelHealth {
  model: string;
  precision: number;
  status: "healthy" | "degraded";
}

export const MODEL_HEALTH: ModelHealth[] = [
  { model: "BGE-M3 Embeddings", precision: 94, status: "healthy" },
  { model: "CLIP (image)", precision: 89, status: "healthy" },
  { model: "Whisper (audio)", precision: 91, status: "healthy" },
  { model: "Claude (reranking)", precision: 96, status: "healthy" },
  { model: "GPT (compréhension)", precision: 88, status: "degraded" },
];
