"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Movie } from "@/lib/types";
import { MovieCard } from "./movie-card";

interface SectionRowProps {
  title?: string;
  subtitle?: string;
  movies: Movie[];
}

/** Netflix-style horizontal scrolling row of movie cards. */
export function SectionRow({ title, subtitle, movies }: SectionRowProps) {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    scroller.current?.scrollBy({ left: dir * 600, behavior: "smooth" });
  };

  return (
    <section className="group/row">
      {(title || subtitle) && (
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            {title && (
              <h3 className="font-display text-xl font-semibold sm:text-2xl">
                {title}
              </h3>
            )}
            {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="grid size-9 place-items-center rounded-full glass text-content transition-colors hover:bg-white/10 cursor-pointer rtl:rotate-180"
              aria-label="Previous"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="grid size-9 place-items-center rounded-full glass text-content transition-colors hover:bg-white/10 cursor-pointer rtl:rotate-180"
              aria-label="Next"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      )}

      <div
        ref={scroller}
        className="no-scrollbar -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-2"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            className="w-[150px] shrink-0 snap-start sm:w-[180px]"
          />
        ))}
      </div>
    </section>
  );
}
