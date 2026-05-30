"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { Globe, Check } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeMeta, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const change = (next: Locale) => {
    setOpen(false);
    // @ts-expect-error -- next-intl accepts params for dynamic segments
    router.replace({ pathname, params }, { locale: next });
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 rounded-full glass px-3 text-sm font-medium transition-colors hover:bg-white/10 cursor-pointer"
        aria-label="Change language"
      >
        <Globe className="size-4" />
        <span className="hidden sm:inline">{localeMeta[locale].flag}</span>
        <span className="uppercase">{locale}</span>
      </button>

      {open && (
        <div className="absolute end-0 mt-2 w-44 overflow-hidden rounded-xl glass-strong p-1 shadow-[var(--shadow-soft)]">
          {locales.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => change(l)}
              className={cn(
                "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white/8 cursor-pointer",
                l === locale && "text-accent-soft",
              )}
            >
              <span className="flex items-center gap-2">
                <span>{localeMeta[l].flag}</span>
                {localeMeta[l].label}
              </span>
              {l === locale && <Check className="size-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
