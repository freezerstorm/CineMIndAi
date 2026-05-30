"use client";

import { motion } from "framer-motion";
import { Clock, Search, TrendingUp, Users } from "lucide-react";

const ICONS = {
  users: Users,
  search: Search,
  trending: TrendingUp,
  clock: Clock,
} as const;

export function StatCard({
  label,
  value,
  icon,
  hint,
  index = 0,
}: {
  label: string;
  value: string;
  icon: keyof typeof ICONS;
  hint?: string;
  index?: number;
}) {
  const Icon = ICONS[icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative overflow-hidden rounded-2xl glass p-5"
    >
      <div className="absolute -right-6 -top-6 size-20 rounded-full bg-accent/10 blur-2xl" />
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className="grid size-9 place-items-center rounded-xl bg-white/5">
          <Icon className="size-4 text-accent-soft" />
        </span>
      </div>
      <p className="font-display text-3xl font-bold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-emerald-300">{hint}</p>}
    </motion.div>
  );
}
