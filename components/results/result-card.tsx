"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, ChevronDown, PlayCircle, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { SearchResult } from "@/lib/types";
import { Poster } from "@/components/shared/poster";
import { ConfidenceBar } from "@/components/shared/confidence-bar";
import { FavoriteButton } from "@/components/shared/favorite-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ResultCard({
  result,
  rank,
  index,
}: {
  result: SearchResult;
  rank: number;
  index: number;
}) {
  const t = useTranslations("search");
  const tc = useTranslations("common");
  const [open, setOpen] = useState(rank === 1);
  const { movie, score, matchedClues } = result;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass overflow-hidden rounded-2xl"
    >
      <div className="flex flex-col gap-5 p-4 sm:flex-row sm:p-5">
        <div className="relative w-28 shrink-0 self-center sm:w-36 sm:self-start">
          <span className="absolute -left-2 -top-2 z-10 grid size-7 place-items-center rounded-full accent-gradient text-xs font-bold text-white shadow-[0_6px_20px_-6px_rgba(124,58,237,0.9)]">
            {rank}
          </span>
          <Link href={`/movie/${movie.id}`}>
            <Poster path={movie.poster} title={movie.title} seed={movie.id} />
          </Link>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Link
                href={`/movie/${movie.id}`}
                className="font-display text-xl font-bold leading-tight transition-colors hover:text-accent-soft"
              >
                {movie.title}
              </Link>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                <span>{movie.year}</span>
                <span className="text-white/20">·</span>
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <Star className="size-3.5 fill-amber-300" />
                  {movie.rating.toFixed(1)}
                </span>
              </p>
            </div>
            <FavoriteButton id={movie.id} />
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {movie.genres.slice(0, 3).map((g) => (
              <Badge key={g} variant="outline">
                {g}
              </Badge>
            ))}
          </div>

          <p className="mt-3 line-clamp-2 text-sm text-muted">{movie.plot}</p>

          <div className="mt-4 max-w-sm">
            <ConfidenceBar score={score} label={tc("confidence")} />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button asChild size="sm" variant="secondary">
              <Link href={`/movie/${movie.id}`}>{tc("viewDetails")}</Link>
            </Button>
            {movie.trailer && (
              <Button asChild size="sm" variant="ghost">
                <a
                  href={`https://www.youtube.com/watch?v=${movie.trailer}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PlayCircle className="size-4" />
                  {tc("watchTrailer")}
                </a>
              </Button>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="ms-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-accent-soft transition-colors hover:bg-white/5 cursor-pointer"
            >
              {t("why")}
              <ChevronDown
                className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/5 bg-white/[0.02] p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                {t("why")}
              </p>
              <div className="flex flex-wrap gap-2">
                {matchedClues.map((clue) => (
                  <span
                    key={clue}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300"
                  >
                    <Check className="size-3.5" />
                    {clue}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
