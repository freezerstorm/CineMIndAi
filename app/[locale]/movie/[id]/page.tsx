import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { Clapperboard, Clock, Star } from "lucide-react";
import { getMovie, getSimilar, MOVIES } from "@/lib/mock/movies";
import { Backdrop } from "@/components/shared/backdrop";
import { Poster } from "@/components/shared/poster";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { SectionRow } from "@/components/shared/section-row";
import { Trailer } from "@/components/movie/trailer";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function generateStaticParams() {
  return MOVIES.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const movie = getMovie(id);
  if (!movie) return {};
  return { title: movie.title, description: movie.plot };
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const movie = getMovie(id);
  if (!movie) notFound();

  const t = await getTranslations("movie");
  const tc = await getTranslations("common");
  const similar = getSimilar(id);

  return (
    <article className="pb-16">
      {/* Hero banner */}
      <div className="relative">
        <div className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
          <Backdrop path={movie.backdrop} alt={movie.title} seed={movie.id} priority />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/80 to-transparent" />
        </div>

        <div className="mx-auto -mt-56 max-w-7xl px-4 sm:px-6">
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end">
            <div className="w-40 shrink-0 sm:w-56">
              <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] ring-1 ring-white/10">
                <Poster
                  path={movie.poster}
                  title={movie.title}
                  seed={movie.id}
                  size="w500"
                  priority
                />
              </div>
            </div>

            <div className="flex-1 pb-2">
              <div className="mb-3 flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <Badge key={g} variant="glass">
                    {g}
                  </Badge>
                ))}
              </div>
              <h1 className="font-display text-3xl font-bold sm:text-5xl">
                {movie.title}
              </h1>
              {movie.originalTitle && movie.originalTitle !== movie.title && (
                <p className="mt-1 text-muted">{movie.originalTitle}</p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span>{movie.year}</span>
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <Star className="size-4 fill-amber-300" />
                  {movie.rating.toFixed(1)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {movie.runtime} min
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clapperboard className="size-4" />
                  {movie.director}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <FavoriteButton id={movie.id} />
                <span className="text-sm text-muted">{tc("addFavorite")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <div className="space-y-12">
            {/* Synopsis */}
            <section>
              <h2 className="mb-3 font-display text-2xl font-bold">
                {t("synopsis")}
              </h2>
              <p className="max-w-2xl leading-relaxed text-content/85">
                {movie.plot}
              </p>
            </section>

            {/* Trailer */}
            <section>
              <h2 className="mb-4 font-display text-2xl font-bold">
                {t("trailer")}
              </h2>
              <Trailer
                youtubeId={movie.trailer}
                backdrop={movie.backdrop}
                title={movie.title}
                seed={movie.id}
                label={t("playTrailer")}
              />
            </section>

            {/* Cast */}
            <section>
              <h2 className="mb-4 font-display text-2xl font-bold">{t("cast")}</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {movie.cast.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center gap-3 rounded-xl glass p-3"
                  >
                    <Avatar className="size-11">
                      <AvatarFallback className="accent-gradient text-white">
                        {initials(c.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{c.name}</p>
                      <p className="truncate text-xs text-muted">{c.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Matching scenes */}
            <section>
              <h2 className="mb-1 font-display text-2xl font-bold">
                {t("matchingScenes")}
              </h2>
              <p className="mb-4 text-sm text-muted">
                {t("matchingScenesHint")}
              </p>
              <div className="space-y-3">
                {movie.scenes.map((scene) => (
                  <div
                    key={scene.id}
                    className="flex gap-4 rounded-xl glass p-4"
                  >
                    <span className="shrink-0 rounded-lg bg-accent/15 px-3 py-1 font-mono text-xs text-accent-soft">
                      {scene.timestamp}
                    </span>
                    <p className="text-sm text-content/85">{scene.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="rounded-2xl glass p-5">
              <h3 className="mb-4 font-display text-lg font-semibold">
                {t("director")}
              </h3>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="accent-gradient text-white">
                    {initials(movie.director)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{movie.director}</span>
              </div>

              <h3 className="mb-3 mt-6 font-display text-lg font-semibold">
                {tc("genres")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {[...movie.visualTags, ...movie.emotions].slice(0, 8).map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Similar */}
        <section className="mt-16">
          <SectionRow title={t("similar")} movies={similar} />
        </section>
      </div>
    </article>
  );
}
