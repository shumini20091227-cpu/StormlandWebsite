import Link from "next/link";
import type { Article } from "@/data/articles";
import {
  getArticleTitle,
  getCategoryLabel,
} from "@/data/articles";
import type { SectionId } from "@/data/sections";
import {
  getSectionDescription,
  getSectionLabel,
  sectionPath,
} from "@/data/sections";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatDate } from "@/i18n/utils";
import { ArticleIllustration } from "./StickFigures";

export function SectionIllustration({
  section,
  className,
}: {
  section: SectionId;
  className?: string;
}) {
  const sketch = {
    stroke: "currentColor",
    strokeWidth: 2.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  const icons: Record<SectionId, React.ReactNode> = {
    regular: (
      <svg viewBox="0 0 80 80" className={className} aria-hidden>
        <circle cx="40" cy="40" r="28" {...sketch} />
        <path d="M40 20 L40 40 L55 48" {...sketch} />
      </svg>
    ),
    "what-if": (
      <svg viewBox="0 0 80 80" className={className} aria-hidden>
        <circle cx="40" cy="36" r="24" {...sketch} />
        <text x="40" y="44" textAnchor="middle" fontSize="28" fill="currentColor">
          ?
        </text>
      </svg>
    ),
    "how-to": (
      <svg viewBox="0 0 80 80" className={className} aria-hidden>
        <path d="M20 55 L35 35 L50 45 L62 25" {...sketch} />
        <path d="M15 62 L65 62" {...sketch} strokeWidth={1.5} />
        <path d="M55 20 L62 25 L58 32" {...sketch} strokeWidth={1.5} />
      </svg>
    ),
    special: (
      <svg viewBox="0 0 80 80" className={className} aria-hidden>
        <path d="M14 22 Q40 14 66 22 L66 56 Q40 48 14 56 Z" {...sketch} />
        <path d="M40 22 V56" {...sketch} strokeWidth={1.5} />
        <path d="M22 32 Q40 28 58 32" {...sketch} strokeWidth={1.5} />
        <path d="M22 44 Q40 40 58 44" {...sketch} strokeWidth={1.5} />
      </svg>
    ),
  };

  return icons[section];
}

export function DashboardSection({
  sectionId,
  articles,
  locale,
  dict,
}: {
  sectionId: SectionId;
  articles: Article[];
  locale: Locale;
  dict: Dictionary;
}) {
  const label = getSectionLabel(sectionId, locale);
  const description = getSectionDescription(sectionId, locale);
  const href = sectionPath(locale, sectionId);
  const preview = articles.slice(0, 3);

  return (
    <section className="flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-sm transition-shadow hover:border-[var(--accent)]/25 hover:shadow-md">
      <div className="border-b border-[var(--border)] bg-[var(--paper)] p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-white text-[var(--accent)]">
            <SectionIllustration section={sectionId} className="h-9 w-9" />
          </div>
          <div className="min-w-0 flex-1">
            <Link href={href}>
              <h2 className="font-serif text-xl font-bold text-[var(--ink)] transition-colors hover:text-[var(--accent)] md:text-2xl">
                {label}
              </h2>
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              {description}
            </p>
          </div>
          <Link
            href={href}
            className="hidden shrink-0 text-sm font-semibold text-[var(--accent)] hover:underline sm:inline"
          >
            {dict.home.viewAll}
          </Link>
        </div>
      </div>

      {preview.length === 0 ? (
        <p className="p-5 text-sm text-[var(--muted)]">{dict.section.empty}</p>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {preview.map((article) => (
            <Link
              key={article.slug}
              href={`/${locale}/articles/${article.slug}`}
              className="group flex gap-3 p-4 transition-colors hover:bg-[var(--paper)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-dashed border-[var(--border)] bg-[var(--paper)] text-[var(--accent)]">
                <ArticleIllustration
                  category={article.category}
                  className="h-7 w-7"
                />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-medium text-[var(--accent)]">
                  {getCategoryLabel(article.category, locale)}
                </span>
                <h3 className="mt-0.5 line-clamp-2 font-serif text-sm font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {getArticleTitle(article, locale)}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[var(--muted)]">
                  {formatDate(article.date, locale)} · {article.readTime}{" "}
                  {dict.article.minRead}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="border-t border-[var(--border)] p-3 sm:hidden">
        <Link
          href={href}
          className="block text-center text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          {dict.home.viewAll} →
        </Link>
      </div>
    </section>
  );
}
