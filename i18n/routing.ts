import { defineRouting } from "next-intl/routing";

export const locales = ["fr", "en", "es", "ar"] as const;
export type Locale = (typeof locales)[number];

export const localeMeta: Record<Locale, { label: string; flag: string; dir: "ltr" | "rtl" }> = {
  fr: { label: "Français", flag: "🇫🇷", dir: "ltr" },
  en: { label: "English", flag: "🇬🇧", dir: "ltr" },
  es: { label: "Español", flag: "🇪🇸", dir: "ltr" },
  ar: { label: "العربية", flag: "🇸🇦", dir: "rtl" },
};

export const routing = defineRouting({
  locales,
  defaultLocale: "fr",
  localePrefix: "always",
});
