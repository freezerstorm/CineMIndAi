# CineMind AI

> Retrouvez n'importe quel film, série, anime ou documentaire à partir d'un simple souvenir, d'une scène, d'un dialogue ou d'un média — grâce à l'IA.

CineMind AI est une plateforme premium (style Netflix × Senpai Stream × ChatGPT) de recherche de contenus audiovisuels à partir d'informations incomplètes.

**Ce dépôt contient la Phase 1 : la vitrine de design front-end** — une application Next.js 15 entièrement fonctionnelle côté interface, multilingue, tournant **hors-ligne sur des données fictives**. Toute la couche "IA / recherche" est simulée derrière `lib/mock/*` afin que le futur backend (TMDB + LLM + Qdrant) s'y branche sans toucher à l'UI.

## ✨ Fonctionnalités (Phase 1)

- **Accueil** — hero plein écran avec carrousel d'affiches, sections Tendances (Films / Séries / Animes / Documentaires) et exemples cliquables.
- **Moteur de recherche IA** — saisie intelligente, **upload multimédia** (image / vidéo / audio), **agent conversationnel**, et **Memory Reconstruction Engine** (indices fiables vs incertains + questions ciblées).
- **Résultats** — cartes premium avec **score de confiance animé** et explication « Pourquoi ce résultat ? ».
- **Détail film** — bannière hero, synopsis, casting, réalisateur, bande-annonce, scènes correspondantes, films similaires.
- **Espace utilisateur** — historique, favoris (persistés), recommandations, paramètres.
- **Espace administrateur** — statistiques, films introuvables, monitoring IA.
- **Multilingue** — 🇫🇷 Français · 🇬🇧 English · 🇪🇸 Español · 🇸🇦 العربية (avec **RTL**).
- Design sombre premium : glassmorphism, dégradés d'accent violet, animations Framer Motion, responsive mobile/desktop.

## 🧱 Stack

| Couche | Techno |
| --- | --- |
| Framework | Next.js 16 (App Router) · React 19 · TypeScript |
| Style | TailwindCSS v4 · composants façon shadcn/ui |
| Animations | Framer Motion |
| État client | Zustand |
| i18n | next-intl (`fr` / `en` / `es` / `ar`) |
| Images | next/image + CDN TMDB (avec repli dégradé) |

## 🚀 Démarrage

```bash
npm install
npm run dev
# http://localhost:3000  (redirige vers /fr)
```

Build de production :

```bash
npm run build
npm start
```

> Aucune clé API n'est nécessaire en Phase 1. Copiez `.env.example` vers `.env.local` lorsque vous brancherez le backend.

## 📁 Structure

```
app/[locale]/        # routes localisées (home, search, movie/[id], dashboard, admin)
components/
  ui/                # primitives (button, card, badge, tabs, textarea, input, avatar)
  layout/            # navbar (+ sélecteur de langue), footer
  home/              # hero, tendances, exemples
  search/            # saisie, upload, agent conversationnel, memory reconstruction
  results/           # carte résultat + score de confiance + explication
  movie/             # bande-annonce
  dashboard/ admin/  # barre latérale, cartes stats, graphiques
  shared/            # Poster, Backdrop, MovieCard, SectionRow, ConfidenceBar, Reveal
lib/
  mock/              # movies · search (moteur simulé) · dashboard
  types.ts utils.ts
store/               # zustand (favoris, état de recherche)
i18n/  messages/      # config next-intl + traductions
```

## 🗺️ Feuille de route (phases suivantes)

Hors périmètre de cette vitrine, mais l'architecture est prête à les accueillir :

- **Backend** FastAPI (Python 3.12) + PostgreSQL
- **Recherche vectorielle** Qdrant · **cache** Redis · **stockage** S3
- **IA réelle** : compréhension (GPT/Claude), embeddings **BGE-M3**, **CLIP** (image), **Whisper** (audio), reranking LLM
- Authentification, moteur de recommandation, SEO (sitemap + schema.org Movie)
- Dockerisation complète (`docker-compose`)

### Pipeline IA cible

`Compréhension → Extraction d'indices → Embedding → Recherche Qdrant → Raisonnement LLM → Classement → Résultats`

## ⚠️ Note

Données 100 % fictives à but de démonstration. Sources prévues en production : TMDB, IMDb, MovieLens, OpenSubtitles, Wikidata.
