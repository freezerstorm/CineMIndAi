"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { HeartCrack } from "lucide-react";
import { usePrefsStore } from "@/store/use-prefs-store";
import { getMovie } from "@/lib/mock/movies";
import { MovieCard } from "@/components/shared/movie-card";

export function FavoritesGrid() {
  const favorites = usePrefsStore((s) => s.favorites);
  const t = useTranslations("dashboard");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-40" />;

  const movies = favorites.map((id) => getMovie(id)).filter(Boolean);

  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl glass p-12 text-center">
        <HeartCrack className="size-8 text-muted" />
        <p className="text-sm text-muted">{t("empty")}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie!.id} movie={movie!} />
      ))}
    </div>
  );
}
