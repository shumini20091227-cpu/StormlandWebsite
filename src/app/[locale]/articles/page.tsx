import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/data/articles";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return {
    title: dict.article.allArticles,
    description: dict.article.allArticlesBody(articles.length),
  };
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  const sorted = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="border-b border-[var(--border)] pb-8">
        <h1 className="font-serif text-4xl font-bold text-[var(--ink)]">
          {dict.article.allArticles}
        </h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          {dict.article.allArticlesBody(articles.length)}
        </p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            locale={locale}
            dict={dict}
          />
        ))}
      </div>
    </div>
  );
}
