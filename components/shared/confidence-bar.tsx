"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function colorFor(score: number) {
  if (score >= 90) return "from-emerald-400 to-emerald-500";
  if (score >= 75) return "from-accent to-accent-2";
  return "from-amber-400 to-amber-500";
}

export function ConfidenceBar({
  score,
  label,
  className,
}: {
  score: number;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        {label && <span className="text-muted">{label}</span>}
        <span className="font-display font-semibold tabular-nums text-content">
          {score}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", colorFor(score))}
          initial={{ width: 0 }}
          whileInView={{ width: `${score}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
