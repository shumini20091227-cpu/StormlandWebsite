import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleIllustration } from "@/components/StickFigures";
import {
  categories,
  getArticlesByCategory,
  getCategoryDescription,
  getCategoryLabel,
  type Category,
} from "@/data/articles";
import { isValidLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface PageProps {
  params: Promise<{ locale: string; topic: string }>;
}

export async function generateStaticParams() {
  return categories.flatMap((c) =>
    locales.map((locale) => ({ locale, topic: c.id }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, topic } = await params;
  if (!isValidLocale(localeParam)) return {};
  const decoded = decodeURIComponent(topic) as Category;
  const cat = categories.find((c) => c.id === decoded);
  if (!cat) return {};
  const locale = localeParam as Locale;
  return {
    title: getCategoryLabel(decoded, locale),
    description: getCategoryDescription(decoded, locale),
  };
}

export default async function TopicPage({ params }: PageProps) {
  const { locale: localeParam, topic } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  const decoded = decodeURIComponent(topic) as Category;
  const cat = categories.find((c) => c.id === decoded);
  if (!cat) notFound();

  const topicArticles = getArticlesByCategory(decoded);
  const label = getCategoryLabel(decoded, locale);
  const description = getCategoryDescription(decoded, locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-center">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--paper)] text-[var(--accent)]">
          <ArticleIllustration category={cat.id} className="h-14 w-14" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            {dict.topic.label}
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold text-[var(--ink)]">
            {label}
          </h1>
          <p className="mt-2 text-[var(--muted)]">{description}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {dict.topic.articleCount(topicArticles.length)}
          </p>
        </div>
      </header>

      {topicArticles.length === 0 ? (
        <p className="mt-10 text-[var(--muted)]">{dict.topic.empty}</p>
      ) : (
        <div className="mt-10 space-y-0">
          {topicArticles.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              locale={locale}
              dict={dict}
              variant="horizontal"
            />
          ))}
        </div>
      )}
    </div>
  );
}
