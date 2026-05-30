"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FAVORITE_IDS } from "@/lib/mock/dashboard";

interface PrefsState {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const usePrefsStore = create<PrefsState>()(
  persist(
    (set, get) => ({
      favorites: FAVORITE_IDS,
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((f) => f !== id)
            : [...state.favorites, id],
        })),
      isFavorite: (id) => get().favorites.includes(id),
    }),
    { name: "cinemind-prefs" },
  ),
);
