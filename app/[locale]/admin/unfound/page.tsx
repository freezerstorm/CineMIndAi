import { setRequestLocale, getTranslations } from "next-intl/server";
import { FileQuestion } from "lucide-react";
import { UNFOUND_QUERIES } from "@/lib/mock/dashboard";
import { Badge } from "@/components/ui/badge";

export default async function UnfoundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold">{t("unfound")}</h2>
        <p className="text-sm text-muted">{t("unfoundDesc")}</p>
      </div>

      <div className="overflow-hidden rounded-2xl glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/8 text-start text-xs uppercase tracking-wide text-muted">
              <th className="px-5 py-3 text-start font-medium">{t("query")}</th>
              <th className="hidden px-5 py-3 text-start font-medium sm:table-cell">
                {t("date")}
              </th>
              <th className="px-5 py-3 text-end font-medium">{t("attempts")}</th>
            </tr>
          </thead>
          <tbody>
            {UNFOUND_QUERIES.map((q) => (
              <tr
                key={q.id}
                className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <FileQuestion className="mt-0.5 size-4 shrink-0 text-amber-300" />
                    <span className="text-content/90">{q.query}</span>
                  </div>
                </td>
                <td className="hidden px-5 py-4 text-muted sm:table-cell">
                  {q.date}
                </td>
                <td className="px-5 py-4 text-end">
                  <Badge variant="warning">{q.attempts}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
