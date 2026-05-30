import { setRequestLocale, getTranslations } from "next-intl/server";
import { SettingsForm } from "@/components/dashboard/settings-form";

export default async function SettingsPage({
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
        <h2 className="font-display text-xl font-bold">{t("settings")}</h2>
        <p className="text-sm text-muted">{t("settingsDesc")}</p>
      </div>
      <SettingsForm />
    </div>
  );
}
