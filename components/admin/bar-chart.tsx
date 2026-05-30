"use client";

import { motion } from "framer-motion";

export function BarChart({
  data,
}: {
  data: { day: string; value: number }[];
}) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div className="flex h-48 items-end justify-between gap-2 sm:gap-3">
      {data.map((d, i) => (
        <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex w-full flex-1 items-end">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: `${(d.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="w-full rounded-t-lg accent-gradient"
              style={{ minHeight: 6 }}
            />
          </div>
          <span className="text-xs text-muted">{d.day}</span>
        </div>
      ))}
    </div>
  );
}
