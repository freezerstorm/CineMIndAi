import { setRequestLocale, getTranslations } from "next-intl/server";
import { ADMIN_STATS, SEARCHES_PER_DAY } from "@/lib/mock/dashboard";
import { formatNumber } from "@/lib/utils";
import { StatCard } from "@/components/admin/stat-card";
import { BarChart } from "@/components/admin/bar-chart";

export default async function AdminStatsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  const cards = [
    { label: t("users"), value: formatNumber(ADMIN_STATS.users), icon: "users" as const, hint: "+8.2%" },
    { label: t("searches"), value: formatNumber(ADMIN_STATS.searches), icon: "search" as const, hint: "+12.4%" },
    { label: t("successRate"), value: `${ADMIN_STATS.successRate}%`, icon: "trending" as const, hint: "+1.1%" },
    { label: t("avgResponse"), value: `${(ADMIN_STATS.avgResponseMs / 1000).toFixed(2)}s`, icon: "clock" as const },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold">{t("statistics")}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <StatCard key={c.label} {...c} index={i} />
        ))}
      </div>

      <div className="rounded-2xl glass p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold">{t("searches")}</h3>
          <span className="text-xs text-muted">{t("last7days")}</span>
        </div>
        <BarChart data={SEARCHES_PER_DAY} />
      </div>
    </div>
  );
}
