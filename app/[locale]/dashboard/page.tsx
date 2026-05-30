import { setRequestLocale, getTranslations } from "next-intl/server";
import { CheckCircle2, Search, XCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { HISTORY, TOP_GENRES } from "@/lib/mock/dashboard";
import { getMovie } from "@/lib/mock/movies";
import { Badge } from "@/components/ui/badge";

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dashboard");

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold">{t("history")}</h2>
        <p className="text-sm text-muted">{t("historyDesc")}</p>
      </div>

      <div className="space-y-3">
        {HISTORY.map((entry) => {
          const movie = entry.movieId ? getMovie(entry.movieId) : undefined;
          return (
            <div
              key={entry.id}
              className="flex flex-col gap-3 rounded-xl glass p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-white/5">
                  <Search className="size-4 text-accent-soft" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-content/90">
                    {entry.query}
                  </p>
                  <p className="text-xs text-muted">{entry.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 ps-11 sm:ps-0">
                {entry.resolved ? (
                  <Badge variant="success">
                    <CheckCircle2 className="size-3" />
                    {t("resolved")}
                  </Badge>
                ) : (
                  <Badge variant="warning">
                    <XCircle className="size-3" />
                    {t("unresolved")}
                  </Badge>
                )}
                {movie && (
                  <Link
                    href={`/movie/${movie.id}`}
                    className="text-sm font-medium text-accent-soft hover:underline"
                  >
                    {movie.title}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl glass p-5">
        <h3 className="mb-4 font-display text-lg font-semibold">
          {t("topGenres")}
        </h3>
        <div className="space-y-3">
          {TOP_GENRES.map((g) => (
            <div key={g.name}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-content/85">{g.name}</span>
                <span className="text-muted">{g.weight}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/8">
                <div
                  className="h-full rounded-full accent-gradient"
                  style={{ width: `${g.weight}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
