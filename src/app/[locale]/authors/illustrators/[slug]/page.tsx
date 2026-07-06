import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorAvatar } from "@/components/AuthorCard";
import { getAuthorBySlug, getIllustrators } from "@/data/authors";
import { isValidLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return getIllustrators().flatMap((author) =>
    locales.map((locale) => ({ locale, slug: author.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author || author.role !== "illustrator") return { title: "Illustrator" };
  return {
    title: `${author.name}`,
    description: `${author.name} — Stormlands`,
  };
}

export default async function IllustratorPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  const author = getAuthorBySlug(slug);
  if (!author || author.role !== "illustrator") notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href={localePath(locale, "/authors")}
        className="text-sm text-[var(--muted)] hover:text-[var(--accent)]"
      >
        {dict.authors.back}
      </Link>

      <header className="mt-6 flex flex-col items-center border-b border-[var(--border)] pb-10 text-center">
        <AuthorAvatar author={author} size="xl" />
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {dict.authors.illustrator}
        </p>
        <h1 className="mt-1 font-serif text-4xl font-bold text-[var(--ink)]">
          {author.name}
        </h1>
      </header>

      <p className="mt-10 text-center text-sm text-[var(--muted)]">
        {dict.authors.illustrationComing}
      </p>
    </div>
  );
}
