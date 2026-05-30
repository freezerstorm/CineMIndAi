import { setRequestLocale, getTranslations } from "next-intl/server";
import { FavoritesGrid } from "@/components/dashboard/favorites-grid";

export default async function FavoritesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold">{t("favorites")}</h2>
        <p className="text-sm text-muted">{t("favoritesDesc")}</p>
      </div>
      <FavoritesGrid />
    </div>
  );
}
