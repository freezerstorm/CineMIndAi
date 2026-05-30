import type {
  ConversationTurn,
  MemoryAnalysis,
  Movie,
  SearchResult,
} from "@/lib/types";
import { MOVIES } from "./movies";

/** Normalize: lowercase + strip accents for loose matching. */
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

const STOPWORDS = new Set(
  norm(
    "un une le la les des de du et a au aux avec dans qui que quoi je me souviens dun une il y avait the a an of and with in that was were i remember there",
  ).split(/\s+/),
);

/** Fields of a movie searched against, flattened into one searchable string. */
function haystack(m: Movie): string {
  return norm(
    [
      m.title,
      m.originalTitle ?? "",
      m.plot,
      m.director,
      ...m.genres,
      ...m.cast.map((c) => `${c.name} ${c.character}`),
      ...m.scenes.map((s) => s.description),
      ...m.dialogues,
      ...m.emotions,
      ...m.visualTags,
      ...m.objects,
      ...m.locations,
    ].join(" "),
  );
}

/**
 * Curated answers for the showcase example prompts so the demo always shines.
 * Keyed by a normalized substring of the query.
 */
const CURATED: { match: string[]; ids: string[] }[] = [
  {
    match: ["boucle temporelle", "meme journee", "same day", "time loop", "revit la meme", "bucle"],
    ids: ["groundhog-day", "edge-of-tomorrow", "palm-springs"],
  },
  {
    match: ["cheveux bleus", "blue hair", "pelo azul", "fille", "pouvoirs", "powers"],
    ids: ["stranger-things", "your-name", "demon-slayer"],
  },
  {
    match: ["chimie", "chemistry", "criminel", "criminal", "professeur", "quimica"],
    ids: ["breaking-bad", "parasite", "dark"],
  },
  {
    match: ["robots", "monstres", "monsters", "geants", "titans", "giant"],
    ids: ["attack-on-titan", "demon-slayer", "interstellar"],
  },
  {
    match: ["voyage dans le temps", "time travel", "voiture", "car", "delorean", "viaje en el tiempo"],
    ids: ["back-to-the-future", "interstellar", "dark"],
  },
  {
    match: ["montre", "watch", "science-fiction", "voyageait dans le temps"],
    ids: ["back-to-the-future", "interstellar", "inception"],
  },
];

function cluesFor(m: Movie, query: string): string[] {
  const q = norm(query);
  const candidates = [
    ...m.visualTags,
    ...m.emotions,
    ...m.objects,
    ...m.locations,
    ...m.genres,
  ];
  const hit = candidates.filter((c) => {
    const tokens = norm(c).split(/\s+/);
    return tokens.some((t) => t.length > 3 && q.includes(t));
  });
  // Always surface a few signature tags even when not literally typed.
  const signature = m.visualTags.slice(0, 3);
  return Array.from(new Set([...hit, ...signature])).slice(0, 5);
}

function scoreMovie(m: Movie, query: string): number {
  const hay = haystack(m);
  const tokens = norm(query)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));
  if (tokens.length === 0) return 0;
  let hits = 0;
  for (const t of tokens) if (hay.includes(t)) hits++;
  return hits / tokens.length;
}

/**
 * Mock semantic search. In Phase 2 this is replaced by a real
 * embedding + Qdrant + LLM-rerank pipeline behind the same signature.
 */
export function searchMovies(query: string): SearchResult[] {
  const q = norm(query);

  // 1) Curated demo answers
  const curated = CURATED.find((c) => c.match.some((m) => q.includes(norm(m))));
  if (curated) {
    const scores = [98, 91, 88, 82, 76];
    return curated.ids
      .map((id, i) => {
        const movie = MOVIES.find((m) => m.id === id)!;
        return {
          movie,
          score: scores[i] ?? 70,
          matchedClues: cluesFor(movie, query),
        };
      })
      .filter((r) => r.movie);
  }

  // 2) Keyword scoring fallback
  const ranked = MOVIES.map((m) => ({ movie: m, raw: scoreMovie(m, query) }))
    .filter((r) => r.raw > 0)
    .sort((a, b) => b.raw - a.raw)
    .slice(0, 5);

  if (ranked.length === 0) {
    // 3) Nothing matched: return trending-ish picks at modest confidence
    return MOVIES.slice(0, 3).map((movie, i) => ({
      movie,
      score: 64 - i * 6,
      matchedClues: cluesFor(movie, query),
    }));
  }

  return ranked.map((r, i) => ({
    movie: r.movie,
    score: Math.min(97, Math.round(58 + r.raw * 40 - i * 3)),
    matchedClues: cluesFor(r.movie, query),
  }));
}

/** Heuristic split of a memory into reliable vs uncertain clues + questions. */
export function analyzeMemory(query: string): MemoryAnalysis {
  const reliable: string[] = [];
  const uncertain: string[] = [];
  const questions: string[] = [];
  const q = norm(query);

  const decade = q.match(/(19|20)\d0|annees?\s?\d0|\d{4}/);
  if (decade) {
    uncertain.push(`Époque approximative : « ${decade[0]} »`);
    questions.push("Êtes-vous sûr·e de la décennie ? À 5 ans près suffit.");
  }
  if (/(bleu|blue|azul|rouge|red|vert|green|orange)/.test(q)) {
    reliable.push("Une couleur marquante est mentionnée");
  }
  if (/(robot|voiture|car|montre|watch|sabre|epee|sword|vaisseau)/.test(q)) {
    reliable.push("Un objet précis est décrit");
    questions.push("Cet objet jouait-il un rôle central dans l'intrigue ?");
  }
  if (/(temps|time|boucle|loop|voyage|futur|passe)/.test(q)) {
    reliable.push("Thème temporel détecté");
  }
  if (/(je crois|peut etre|maybe|je pense|sans doute|environ)/.test(q)) {
    uncertain.push("Formulation hésitante : à confirmer");
  }

  if (reliable.length === 0) reliable.push("Description générale de l'ambiance");
  if (uncertain.length === 0)
    uncertain.push("Détails secondaires possiblement déformés par la mémoire");
  if (questions.length === 0)
    questions.push("Était-ce un film, une série, un anime ou un documentaire ?");

  return { reliable, uncertain, questions };
}

/** Scripted conversational flow for the demo agent. */
export const SAMPLE_CONVERSATION: ConversationTurn[] = [
  { role: "user", text: "Je me souviens d'une montre étrange." },
  { role: "ai", text: "Était-ce un film de science-fiction ?" },
  { role: "user", text: "Oui" },
  { role: "ai", text: "Le personnage voyageait-il dans le temps ?" },
  { role: "user", text: "Oui" },
  {
    role: "ai",
    text: "Je pense l'avoir trouvé : Back to the Future (97%). Le « DeLorean » et le convecteur temporel correspondent à votre souvenir.",
  },
];
