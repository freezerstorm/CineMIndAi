"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Save } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeMeta, type Locale } from "@/i18n/routing";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SettingsForm() {
  const t = useTranslations("dashboard");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const changeLocale = (next: Locale) => {
    // @ts-expect-error -- next-intl accepts params for dynamic segments
    router.replace({ pathname, params }, { locale: next });
  };

  return (
    <div className="max-w-xl space-y-6">
      <div className="rounded-2xl glass p-6">
        <div className="mb-6 flex items-center gap-4">
          <Avatar className="size-16">
            <AvatarFallback className="accent-gradient text-lg text-white">
              EA
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-display text-lg font-semibold">Emmanuel A.</p>
            <p className="text-sm text-muted">{t("profile")}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm text-muted">
              {t("displayName")}
            </label>
            <Input defaultValue="Emmanuel A." />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-muted">
              {t("email")}
            </label>
            <Input defaultValue="abalokodzoemmanuel2004@gmail.com" type="email" />
          </div>

          <div>
            <label className="mb-1.5 block text-sm text-muted">
              {t("language")}
            </label>
            <div className="flex flex-wrap gap-2">
              {locales.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => changeLocale(l)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                    l === locale
                      ? "accent-gradient text-white"
                      : "glass text-content hover:bg-white/10"
                  }`}
                >
                  <span>{localeMeta[l].flag}</span>
                  {localeMeta[l].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Button>
            <Save className="size-4" />
            {t("save")}
          </Button>
        </div>
      </div>
    </div>
  );
}
