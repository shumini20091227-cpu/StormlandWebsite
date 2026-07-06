import Link from "next/link";
import type { Article } from "@/data/articles";
import {
  getArticleAuthorName,
  getArticleTeaser,
  getArticleTitle,
  getCategoryLabel,
} from "@/data/articles";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatDate, localePath } from "@/i18n/utils";
import { ArticleIllustration } from "./StickFigures";

function AuthorByline({
  article,
  locale,
  linked = false,
}: {
  article: Article;
  locale: Locale;
  linked?: boolean;
}) {
  const name = getArticleAuthorName(article);
  if (!linked) {
    return <span className="font-medium text-[var(--ink)]">{name}</span>;
  }
  return (
    <Link
      href={localePath(locale, `/authors/${article.authorSlug}`)}
      className="font-medium text-[var(--ink)] hover:text-[var(--accent)]"
    >
      {name}
    </Link>
  );
}

export function ArticleCard({
  article,
  locale,
  dict,
  variant = "default",
}: {
  article: Article;
  locale: Locale;
  dict: Dictionary;
  variant?: "default" | "compact" | "horizontal";
}) {
  const title = getArticleTitle(article, locale);
  const teaser = getArticleTeaser(article, locale);
  const category = getCategoryLabel(article.category, locale);
  const href = localePath(locale, `/articles/${article.slug}`);

  if (variant === "horizontal") {
    return (
      <Link
        href={href}
        className="group flex gap-4 border-b border-[var(--border)] py-5 transition-colors hover:bg-[var(--paper)]"
      >
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-[var(--paper)] text-[var(--accent)]">
          <ArticleIllustration category={article.category} className="h-12 w-12" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            {category}
          </span>
          <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
            {title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-[var(--muted)]">{teaser}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            <AuthorByline article={article} locale={locale} /> ·{" "}
            {formatDate(article.date, locale)}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={href} className="group block py-3">
        <span className="text-xs font-medium text-[var(--accent)]">{category}</span>
        <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
          {title}
        </h3>
        <p className="mt-1 text-xs text-[var(--muted)]">
          <AuthorByline article={article} locale={locale} /> ·{" "}
          {formatDate(article.date, locale)}
        </p>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-sm transition-all hover:border-[var(--accent)]/25 hover:shadow-md"
    >
      <div className="flex aspect-[16/10] items-center justify-center border-b border-dashed border-[var(--border)] bg-[var(--paper)] text-[var(--accent)]">
        <ArticleIllustration category={article.category} className="h-20 w-20" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          {category}
        </span>
        <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
          {teaser}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
          <AuthorByline article={article} locale={locale} />
          <span>
            {article.readTime} {dict.article.minRead}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function HeroArticle({
  article,
  locale,
  dict,
}: {
  article: Article;
  locale: Locale;
  dict: Dictionary;
}) {
  const title = getArticleTitle(article, locale);
  const teaser = getArticleTeaser(article, locale);
  const category = getCategoryLabel(article.category, locale);

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:py-14">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
            {dict.home.featured} · {category}
          </span>
          <Link href={localePath(locale, `/articles/${article.slug}`)}>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[var(--ink)] transition-colors hover:text-[var(--accent)] md:text-4xl lg:text-5xl">
              {title}
            </h1>
          </Link>
          <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{teaser}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
            <AuthorByline article={article} locale={locale} linked />
            <span>·</span>
            <time>{formatDate(article.date, locale)}</time>
            <span>·</span>
            <span>
              {article.readTime} {dict.article.minRead}
            </span>
          </div>
          <Link
            href={localePath(locale, `/articles/${article.slug}`)}
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            {dict.article.readFull}
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative flex h-64 w-full items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-white md:h-80">
            <ArticleIllustration
              category={article.category}
              className="h-32 w-32 text-[var(--accent)] md:h-40 md:w-40"
            />
            <div className="absolute bottom-4 right-4 rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-xs text-[var(--muted)] shadow-sm">
              {dict.home.illustrationCredit}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
