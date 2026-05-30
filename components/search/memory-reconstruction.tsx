"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { BadgeCheck, BrainCircuit, CircleHelp, HelpCircle } from "lucide-react";
import type { MemoryAnalysis } from "@/lib/types";

export function MemoryReconstruction({
  analysis,
}: {
  analysis: MemoryAnalysis;
}) {
  const t = useTranslations("search");

  const columns = [
    {
      key: "reliable",
      title: t("reliable"),
      items: analysis.reliable,
      Icon: BadgeCheck,
      accent: "text-emerald-300",
      bg: "bg-emerald-500/10",
    },
    {
      key: "uncertain",
      title: t("uncertain"),
      items: analysis.uncertain,
      Icon: CircleHelp,
      accent: "text-amber-300",
      bg: "bg-amber-500/10",
    },
    {
      key: "questions",
      title: t("questions"),
      items: analysis.questions,
      Icon: HelpCircle,
      accent: "text-accent-soft",
      bg: "bg-accent/10",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-5"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-xl accent-gradient">
          <BrainCircuit className="size-5 text-white" />
        </span>
        <div>
          <h3 className="font-display text-sm font-semibold">
            {t("memoryTitle")}
          </h3>
          <p className="text-xs text-muted">{t("memoryHint")}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {columns.map((col) => (
          <div key={col.key} className={`rounded-xl ${col.bg} p-4`}>
            <div className={`mb-3 flex items-center gap-2 text-sm font-semibold ${col.accent}`}>
              <col.Icon className="size-4" />
              {col.title}
            </div>
            <ul className="space-y-2 text-sm text-content/85">
              {col.items.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${col.accent} bg-current`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
