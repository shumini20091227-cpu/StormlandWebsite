import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorCard } from "@/components/AuthorCard";
import { getIllustrators, getWriters } from "@/data/authors";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return {
    title: dict.authors.title,
    description: dict.authors.subtitle,
  };
}

export default async function AuthorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  const writers = getWriters();
  const illustrators = getIllustrators();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Stormlands
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[var(--ink)]">
          {dict.authors.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">{dict.authors.subtitle}</p>
      </header>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          {dict.authors.writing}
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">{dict.authors.writingCount}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {writers.map((author) => (
            <AuthorCard
              key={author.slug}
              author={author}
              locale={locale}
              dict={dict}
            />
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          {dict.authors.illustration}
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          {dict.authors.illustrationCount}
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {illustrators.map((author) => (
            <AuthorCard
              key={author.slug}
              author={author}
              locale={locale}
              dict={dict}
            />
          ))}
        </div>
      </section>

      <div className="mt-12 text-center">
        <Link
          href={localePath(locale, "/about")}
          className="text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          {dict.authors.learnStormlands}
        </Link>
      </div>
    </div>
  );
}
