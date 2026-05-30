import { setRequestLocale, getTranslations } from "next-intl/server";
import { Sparkles } from "lucide-react";
import { RECOMMENDATIONS } from "@/lib/mock/dashboard";
import { SectionRow } from "@/components/shared/section-row";

export default async function RecommendationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard");

  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-xl font-bold">
          {t("recommendations")}
        </h2>
        <p className="text-sm text-muted">{t("recommendationsDesc")}</p>
      </div>

      {RECOMMENDATIONS.map((row) => (
        <div key={row.reason}>
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="size-4 text-accent-soft" />
            <h3 className="font-display text-base font-semibold">{row.reason}</h3>
          </div>
          <SectionRow movies={row.movies} />
        </div>
      ))}
    </div>
  );
}
