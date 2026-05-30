import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");

  return (
    <footer className="mt-24 border-t border-white/5 bg-bg-2/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl accent-gradient">
                <Sparkles className="size-5 text-white" />
              </span>
              <span className="font-display text-lg font-bold">
                CineMind<span className="text-accent-soft"> AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted">{t("tagline")}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">{t("product")}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/search" className="hover:text-content">
                  {tn("search")}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-content">
                  {tn("dashboard")}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-content">
                  {tn("admin")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">{t("legal")}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li className="cursor-default hover:text-content">Privacy</li>
              <li className="cursor-default hover:text-content">Terms</li>
              <li className="cursor-default hover:text-content">Cookies</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CineMind AI. {t("rights")}</p>
          <p className="max-w-xl">{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
