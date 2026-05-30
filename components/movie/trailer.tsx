"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Backdrop } from "@/components/shared/backdrop";

export function Trailer({
  youtubeId,
  backdrop,
  title,
  seed,
  label,
}: {
  youtubeId?: string;
  backdrop: string;
  title: string;
  seed: string;
  label: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl glass">
      {playing && youtubeId ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => youtubeId && setPlaying(true)}
          className="group absolute inset-0 grid place-items-center cursor-pointer"
        >
          <Backdrop path={backdrop} alt={title} seed={seed} />
          <div className="absolute inset-0 bg-bg/50 transition-colors group-hover:bg-bg/30" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <span className="grid size-16 place-items-center rounded-full accent-gradient shadow-[0_10px_40px_-8px_rgba(124,58,237,0.9)] transition-transform group-hover:scale-110">
              <Play className="size-7 fill-white text-white ps-1" />
            </span>
            <span className="font-display text-sm font-semibold">{label}</span>
          </div>
        </button>
      )}
    </div>
  );
}
