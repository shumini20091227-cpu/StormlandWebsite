import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorAvatar } from "@/components/AuthorCard";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/data/articles";
import {
  getAuthorBySlug,
  getAuthorFieldsLabel,
  getAuthorHighlights,
  getWriters,
} from "@/data/authors";
import { isValidLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return getWriters().flatMap((author) =>
    locales.map((locale) => ({ locale, slug: author.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isValidLocale(localeParam)) return { title: "Author" };
  const author = getAuthorBySlug(slug);
  if (!author || author.role !== "writer") return { title: "Author" };
  const fields = getAuthorFieldsLabel(author, localeParam);
  return {
    title: author.name,
    description: author.bio || fields || author.name,
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  const author = getAuthorBySlug(slug);
  if (!author || author.role !== "writer") notFound();

  const authorArticles = articles.filter((a) => a.authorSlug === slug);
  const fields = getAuthorFieldsLabel(author, locale);
  const highlights = getAuthorHighlights(author, locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href={localePath(locale, "/authors")}
        className="text-sm text-[var(--muted)] hover:text-[var(--accent)]"
      >
        {dict.authors.back}
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-10">
        <div className="flex flex-col items-center text-center">
          <AuthorAvatar author={author} size="xl" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            {dict.authors.writer}
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold text-[var(--ink)]">
            {author.name}
          </h1>
          {fields ? <p className="mt-2 text-[var(--muted)]">{fields}</p> : null}
        </div>

        {(author.bio || (highlights && highlights.length > 0)) && (
          <div className="mx-auto mt-8 max-w-2xl">
            {author.bio ? (
              <p className="text-center leading-relaxed text-[var(--ink)]">
                {locale === "en" ? author.bioEn || author.bio : author.bio}
              </p>
            ) : null}

            {highlights && highlights.length > 0 && (
              <div className="mt-6">
                <h2 className="text-center text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  {dict.authors.awards}
                </h2>
                <ul className="mt-3 space-y-2">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[var(--muted)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </header>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          {dict.authors.articles}
          {authorArticles.length > 0 && (
            <span className="ml-2 text-base font-normal text-[var(--muted)]">
              ({authorArticles.length})
            </span>
          )}
        </h2>

        {authorArticles.length === 0 ? (
          <p className="mt-4 text-[var(--muted)]">{dict.authors.noArticles}</p>
        ) : (
          <div className="mt-6 space-y-0">
            {authorArticles.map((article) => (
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
      </section>
    </div>
  );
}
