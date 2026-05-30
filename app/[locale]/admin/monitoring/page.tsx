import { setRequestLocale, getTranslations } from "next-intl/server";
import { MODEL_HEALTH } from "@/lib/mock/dashboard";
import { ConfidenceBar } from "@/components/shared/confidence-bar";
import { Badge } from "@/components/ui/badge";

export default async function MonitoringPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  const avg = Math.round(
    MODEL_HEALTH.reduce((a, m) => a + m.precision, 0) / MODEL_HEALTH.length,
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold">{t("monitoring")}</h2>
        <p className="text-sm text-muted">{t("monitoringDesc")}</p>
      </div>

      <div className="rounded-2xl glass p-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-muted">{t("precision")}</p>
            <p className="font-display text-4xl font-bold">{avg}%</p>
          </div>
          <Badge variant="success">{t("healthy")}</Badge>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {MODEL_HEALTH.map((m) => (
          <div key={m.model} className="rounded-2xl glass p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="font-display text-sm font-semibold">
                {m.model}
              </span>
              <Badge variant={m.status === "healthy" ? "success" : "warning"}>
                {m.status === "healthy" ? t("healthy") : t("degraded")}
              </Badge>
            </div>
            <ConfidenceBar score={m.precision} label={t("precision")} />
          </div>
        ))}
      </div>
    </div>
  );
}
