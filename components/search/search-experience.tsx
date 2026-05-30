"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Loader2, Search, Sparkles } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useSearchStore } from "@/store/use-search-store";
import { MultimediaUpload } from "./multimedia-upload";
import { ConversationalAgent } from "./conversational-agent";
import { MemoryReconstruction } from "./memory-reconstruction";
import { ResultCard } from "@/components/results/result-card";

export function SearchExperience({ initialQuery }: { initialQuery?: string }) {
  const t = useTranslations("search");
  const { query, setQuery, run, status, results, analysis } = useSearchStore();

  // Kick off the search if arriving with ?q=
  useEffect(() => {
    if (initialQuery) run(initialQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      {/* Left: input + results */}
      <div className="space-y-6">
        <div className="glass rounded-2xl p-5">
          <Textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) run();
            }}
            placeholder={t("placeholder")}
            className="min-h-32 border-0 bg-white/[0.03]"
          />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">⌘/Ctrl + ↵</p>
            <Button
              size="lg"
              onClick={() => run()}
              disabled={status === "analyzing" || !query.trim()}
            >
              {status === "analyzing" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Search className="size-4" />
              )}
              {t("cta")}
            </Button>
          </div>

          <div className="mt-5 border-t border-white/5 pt-5">
            <MultimediaUpload />
          </div>
        </div>

        {/* Analyzing state */}
        {status === "analyzing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass flex items-center gap-3 rounded-2xl p-6"
          >
            <Sparkles className="size-5 animate-pulse text-accent-soft" />
            <span className="text-sm text-content/90">{t("analyzing")}</span>
          </motion.div>
        )}

        {status === "done" && analysis && (
          <MemoryReconstruction analysis={analysis} />
        )}

        {status === "done" && results.length > 0 && (
          <div>
            <div className="mb-4">
              <h2 className="font-display text-2xl font-bold">
                {t("resultsTitle")}
              </h2>
              <p className="text-sm text-muted">{t("resultsSubtitle")}</p>
            </div>
            <div className="space-y-4">
              {results.map((result, i) => (
                <ResultCard
                  key={result.movie.id}
                  result={result}
                  rank={i + 1}
                  index={i}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right: conversational agent */}
      <div className="lg:sticky lg:top-24 lg:h-[640px]">
        <ConversationalAgent />
      </div>
    </div>
  );
}
