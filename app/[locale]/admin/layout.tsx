import { setRequestLocale, getTranslations } from "next-intl/server";
import { Sidebar } from "@/components/dashboard/sidebar";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6">
      <div className="mb-8">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent-soft">
          Admin
        </span>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-2 text-muted">{t("subtitle")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <Sidebar namespace="admin" title={t("title")} />
        <div>{children}</div>
      </div>
    </div>
  );
}
