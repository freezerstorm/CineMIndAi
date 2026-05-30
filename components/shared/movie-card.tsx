"use client";

import { Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Movie } from "@/lib/types";
import { Poster } from "./poster";
import { FavoriteButton } from "./favorite-button";

interface MovieCardProps {
  movie: Movie;
  index?: number;
  className?: string;
}

export function MovieCard({ movie, className }: MovieCardProps) {
  return (
    <div className={className}>
      <div className="group relative card-hover">
        <Link href={`/movie/${movie.id}`} className="block">
          <Poster path={movie.poster} title={movie.title} seed={movie.id} />
          {/* Hover overlay */}
          <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-bg via-bg/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </Link>

        <div className="absolute right-2 top-2 z-10">
          <FavoriteButton id={movie.id} />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] translate-y-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex items-center gap-1.5 text-xs text-amber-300">
            <Star className="size-3.5 fill-amber-300" />
            {movie.rating.toFixed(1)}
          </div>
        </div>
      </div>

      <div className="mt-2.5 px-0.5">
        <Link
          href={`/movie/${movie.id}`}
          className="line-clamp-1 font-display text-sm font-semibold transition-colors hover:text-accent-soft"
        >
          {movie.title}
        </Link>
        <p className="mt-0.5 line-clamp-1 text-xs text-muted">
          {movie.year} · {movie.genres[0]}
        </p>
      </div>
    </div>
  );
}
