"use client";

import Image from "next/image";
import { useState } from "react";
import { Film } from "lucide-react";
import { cn, tmdbImage } from "@/lib/utils";

function hashHue(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360;
  return h;
}

interface PosterProps {
  path: string;
  title: string;
  seed: string;
  className?: string;
  sizes?: string;
  size?: Parameters<typeof tmdbImage>[1];
  priority?: boolean;
}

/**
 * Cinematic poster: renders the TMDB image when available, otherwise a
 * branded, deterministic gradient placeholder. Always looks intentional.
 */
export function Poster({
  path,
  title,
  seed,
  className,
  sizes = "(max-width: 768px) 45vw, 220px",
  size = "w500",
  priority,
}: PosterProps) {
  const [failed, setFailed] = useState(false);
  const src = tmdbImage(path, size);
  const hue = hashHue(seed);

  return (
    <div
      className={cn(
        "relative aspect-2/3 w-full overflow-hidden rounded-xl bg-bg-2",
        className,
      )}
      style={
        {
          background: `linear-gradient(150deg, hsl(${hue} 55% 22%), hsl(${(hue + 40) % 360} 60% 12%))`,
        } as React.CSSProperties
      }
    >
      {src && !failed ? (
        <Image
          src={src}
          alt={title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
          <Film className="size-8 text-white/40" />
          <span className="font-display text-sm font-semibold leading-tight text-white/85">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
