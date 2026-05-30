"use client";

import { create } from "zustand";
import type { MemoryAnalysis, SearchResult } from "@/lib/types";
import { analyzeMemory, searchMovies } from "@/lib/mock/search";

interface SearchState {
  query: string;
  results: SearchResult[];
  analysis: MemoryAnalysis | null;
  status: "idle" | "analyzing" | "done";
  setQuery: (q: string) => void;
  run: (q?: string) => void;
  reset: () => void;
}

export const useSearchStore = create<SearchState>((set, get) => ({
  query: "",
  results: [],
  analysis: null,
  status: "idle",
  setQuery: (q) => set({ query: q }),
  run: (q) => {
    const query = (q ?? get().query).trim();
    if (!query) return;
    set({ query, status: "analyzing", results: [], analysis: null });
    // Simulate the AI pipeline latency for the showcase.
    setTimeout(() => {
      set({
        results: searchMovies(query),
        analysis: analyzeMemory(query),
        status: "done",
      });
    }, 1400);
  },
  reset: () => set({ query: "", results: [], analysis: null, status: "idle" }),
}));
