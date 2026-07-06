import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleContent } from "@/components/ArticleContent";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ArticleIllustration, StickReader } from "@/components/StickFigures";
import {
  articles,
  getArticleAuthorName,
  getArticleContent,
  getArticleExcerpt,
  getArticleBySlug,
  getArticleHeroImage,
  getArticleTitle,
  getCategoryLabel,
} from "@/data/articles";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatDate, localePath } from "@/i18n/utils";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return articles.flatMap((a) =>
    (["zh", "en"] as const).map((locale) => ({ locale, slug: a.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isValidLocale(localeParam)) return { title: "Not found" };
  const locale = localeParam as Locale;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Not found" };
  return {
    title: getArticleTitle(article, locale),
    description: getArticleExcerpt(article, locale),
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3);

  const title = getArticleTitle(article, locale);
  const excerpt = getArticleExcerpt(article, locale);
  const content = getArticleContent(article, locale);
  const heroImage = getArticleHeroImage(article);
  const category = getCategoryLabel(article.category, locale);

  return (
    <>
      <article>
        <header className="border-b border-[var(--border)] bg-white">
          <div className="mx-auto max-w-3xl px-4 py-10">
            <Link
              href={localePath(locale, `/topics/${encodeURIComponent(article.category)}`)}
              className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              {category}
            </Link>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[var(--ink)] md:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-[var(--muted)]">
              <Link
                href={localePath(locale, `/authors/${article.authorSlug}`)}
                className="font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                {getArticleAuthorName(article)}
              </Link>
              <span>·</span>
              <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
              <span>·</span>
              <span>
                {article.readTime} {dict.article.minRead}
              </span>
            </div>
          </div>

          <div className="mx-auto flex max-w-3xl justify-center px-4 pb-10">
            <div className="relative flex w-full max-w-lg items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[var(--border)] bg-white py-8">
              {heroImage ? (
                <Image
                  src={heroImage}
                  alt=""
                  width={640}
                  height={480}
                  className="h-auto w-full max-h-80 object-contain"
                  priority
                />
              ) : (
                <ArticleIllustration
                  category={article.category}
                  className="h-36 w-36 text-[var(--accent)]"
                />
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10">
          <ArticleContent blocks={content} />

          <div className="mt-12 flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--paper)] p-6">
            <StickReader className="h-20 w-20 shrink-0 text-[var(--muted)]" />
            <div>
              <p className="text-sm font-semibold text-[var(--ink)]">
                {dict.article.illustrationNote}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {dict.article.illustrationNoteBody}
              </p>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[var(--border)] bg-[var(--paper)] py-12">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
              {dict.article.related} · {category}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((a) => (
                <ArticleCard
                  key={a.slug}
                  article={a}
                  locale={locale}
                  dict={dict}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection locale={locale} dict={dict} />
    </>
  );
}
