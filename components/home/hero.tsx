"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Search, Sparkles } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Backdrop } from "@/components/shared/backdrop";
import { Button } from "@/components/ui/button";
import { MOVIES } from "@/lib/mock/movies";

export function Hero() {
  const t = useTranslations("hero");
  const router = useRouter();
  const [value, setValue] = useState("");
  const [index, setIndex] = useState(0);

  const slides = useMemo(
    () => MOVIES.filter((m) => m.kind === "movie" || m.kind === "series").slice(0, 6),
    [],
  );

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  const submit = () => {
    const q = value.trim();
    router.push(`/search${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  };

  const current = slides[index];

  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
      {/* Rotating backdrops */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Backdrop
            path={current.backdrop}
            alt={current.title}
            seed={current.id}
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays: blur + dark gradients */}
      <div className="absolute inset-0 bg-bg/55 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/80 via-transparent to-bg/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 pt-20 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-accent-soft"
        >
          <Sparkles className="size-3.5" />
          {t("badge")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
        >
          <span className="text-gradient">{t("title")}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-balance text-base text-muted sm:text-lg"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder={t("placeholder")}
              className="h-14 w-full rounded-2xl glass-strong ps-12 pe-4 text-base text-content placeholder:text-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            />
          </div>
          <Button size="lg" className="h-14 px-8" onClick={submit}>
            {t("cta")}
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-12 flex max-w-lg items-center justify-center gap-8 text-center"
        >
          {[
            { v: "1M+", k: t("stat1") },
            { v: "96%", k: t("stat2") },
            { v: "4", k: t("stat3") },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-display text-2xl font-bold text-content sm:text-3xl">
                {s.v}
              </div>
              <div className="mt-1 text-xs text-muted">{s.k}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-7 accent-gradient" : "w-3 bg-white/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
