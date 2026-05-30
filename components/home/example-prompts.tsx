"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Quote } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Reveal } from "@/components/shared/reveal";

export function ExamplePrompts() {
  const t = useTranslations("examples");
  const tc = useTranslations("common");
  const router = useRouter();
  const items = t.raw("items") as string[];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <Reveal>
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-muted">{t("subtitle")}</p>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.button
            key={item}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            onClick={() => router.push(`/search?q=${encodeURIComponent(item)}`)}
            className="group relative overflow-hidden rounded-2xl glass p-5 text-start transition-colors hover:bg-white/10 cursor-pointer"
          >
            <div className="absolute -right-6 -top-6 size-24 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100" />
            <Quote className="mb-3 size-5 text-accent-soft" />
            <p className="relative text-sm font-medium leading-relaxed text-content/90">
              {item}
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs font-medium text-accent-soft">
              <span className="opacity-0 transition-opacity group-hover:opacity-100">
                {tc("search")}
              </span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
