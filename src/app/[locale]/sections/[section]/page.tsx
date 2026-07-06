import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionIllustration } from "@/components/DashboardSection";
import { getArticlesBySection } from "@/data/articles";
import {
  getSectionDescription,
  getSectionLabel,
  sections,
  type SectionId,
} from "@/data/sections";
import { isValidLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";

interface PageProps {
  params: Promise<{ locale: string; section: string }>;
}

const validSections = sections.map((s) => s.id);

export async function generateStaticParams() {
  return validSections.flatMap((section) =>
    locales.map((locale) => ({ locale, section }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, section } = await params;
  if (!isValidLocale(localeParam) || !validSections.includes(section as SectionId)) {
    return {};
  }
  const locale = localeParam as Locale;
  return {
    title: getSectionLabel(section as SectionId, locale),
    description: getSectionDescription(section as SectionId, locale),
  };
}

export default async function SectionPage({ params }: PageProps) {
  const { locale: localeParam, section } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  if (!validSections.includes(section as SectionId)) notFound();
  const sectionId = section as SectionId;

  const label = getSectionLabel(sectionId, locale);
  const description = getSectionDescription(sectionId, locale);
  const sectionArticles = getArticlesBySection(sectionId).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href={localePath(locale)}
        className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
      >
        {dict.section.backToArchipelago}
      </Link>

      <header className="mt-6 flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-center">
        <div
          className="flex h-28 w-28 shrink-0 items-center justify-center border-2 border-[var(--accent-dark)] bg-[var(--accent)] text-white shadow-sm"
          style={{ borderRadius: "58% 42% 62% 38% / 48% 58% 42% 52%" }}
        >
          <SectionIllustration section={sectionId} className="h-16 w-16" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            {dict.section.landedOn} · {dict.section.islandLabel}
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold text-[var(--ink)]">
            {label}
          </h1>
          <p className="mt-2 text-[var(--muted)]">{description}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {dict.section.articleCount(sectionArticles.length)}
          </p>
        </div>
      </header>

      {sectionArticles.length === 0 ? (
        <p className="mt-10 text-[var(--muted)]">{dict.section.empty}</p>
      ) : (
        <div className="mt-10 space-y-0">
          {sectionArticles.map((article) => (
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
