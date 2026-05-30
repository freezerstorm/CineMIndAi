"use client";

import { useTranslations } from "next-intl";
import {
  Activity,
  BarChart3,
  Clock,
  FileQuestion,
  Heart,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface Item {
  href: string;
  key: string;
  Icon: LucideIcon;
}

const ITEMS: Record<"dashboard" | "admin", Item[]> = {
  dashboard: [
    { href: "/dashboard", key: "history", Icon: Clock },
    { href: "/dashboard/favorites", key: "favorites", Icon: Heart },
    { href: "/dashboard/recommendations", key: "recommendations", Icon: Sparkles },
    { href: "/dashboard/settings", key: "settings", Icon: Settings },
  ],
  admin: [
    { href: "/admin", key: "statistics", Icon: BarChart3 },
    { href: "/admin/unfound", key: "unfound", Icon: FileQuestion },
    { href: "/admin/monitoring", key: "monitoring", Icon: Activity },
  ],
};

export function Sidebar({
  namespace,
  title,
}: {
  namespace: "dashboard" | "admin";
  title: string;
}) {
  const t = useTranslations(namespace);
  const pathname = usePathname();
  const items = ITEMS[namespace];

  return (
    <nav className="lg:sticky lg:top-24">
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
        {title}
      </p>
      <ul className="flex gap-2 overflow-x-auto no-scrollbar lg:flex-col lg:gap-1 lg:overflow-visible">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "glass text-content"
                    : "text-muted hover:bg-white/5 hover:text-content",
                )}
              >
                <item.Icon
                  className={cn("size-4", active && "text-accent-soft")}
                />
                {t(item.key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
