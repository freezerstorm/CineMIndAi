"use client";

import { useTranslations } from "next-intl";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionRow } from "@/components/shared/section-row";
import { Reveal } from "@/components/shared/reveal";
import { getByKind } from "@/lib/mock/movies";

export function TrendingSection() {
  const t = useTranslations("trending");

  const tabs = [
    { key: "movies", kind: "movie" as const },
    { key: "series", kind: "series" as const },
    { key: "anime", kind: "anime" as const },
    { key: "documentaries", kind: "documentary" as const },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <Reveal>
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-muted">{t("subtitle")}</p>
        </div>
      </Reveal>

      <Tabs defaultValue="movies" className="w-full">
        <div className="mb-8 flex justify-center">
          <TabsList>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.key} value={tab.key}>
                {t(tab.key)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {tabs.map((tab) => (
          <TabsContent key={tab.key} value={tab.key}>
            <SectionRow movies={getByKind(tab.kind)} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
