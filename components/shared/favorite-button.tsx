"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefsStore } from "@/store/use-prefs-store";

export function FavoriteButton({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const toggleFavorite = usePrefsStore((s) => s.toggleFavorite);
  const favorites = usePrefsStore((s) => s.favorites);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const active = mounted && favorites.includes(id);

  return (
    <button
      type="button"
      aria-label="Favorite"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
      }}
      className={cn(
        "grid size-9 place-items-center rounded-full glass-strong text-content transition-transform hover:scale-110 active:scale-95 cursor-pointer",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-4 transition-all",
          active ? "fill-accent-soft text-accent-soft" : "text-white/80",
        )}
      />
    </button>
  );
}
