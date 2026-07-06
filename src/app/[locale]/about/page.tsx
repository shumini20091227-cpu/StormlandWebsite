import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorCard } from "@/components/AuthorCard";
import { NewsletterSection } from "@/components/NewsletterSection";
import { SiteLogo } from "@/components/SiteLogo";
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
    title: dict.nav.about,
    description: dict.about.intro,
  };
}

export default async function AboutPage({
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
    <>
      <div className="mx-auto max-w-4xl px-4 pt-10">
        <Link
          href={localePath(locale)}
          className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          {dict.section.backToArchipelago}
        </Link>
      </div>

      <section className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <SiteLogo className="mx-auto h-16 w-auto object-contain" />
          <p className="mt-6 text-lg font-medium text-[var(--accent)]">
            {dict.about.greeting}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[var(--ink)] md:text-5xl">
            Stormlands
          </h1>
          <p className="mt-2 text-lg text-[var(--accent)]">{dict.about.orgLabel}</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            {dict.about.intro}
          </p>

          <figure className="mx-auto mt-10 max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-3 shadow-sm">
              <Image
                src="/about/team-family.png"
                alt={dict.about.familyPhoto}
                width={1200}
                height={400}
                className="h-auto w-full rounded-xl"
                priority
              />
            </div>
            <figcaption className="mt-3 text-sm text-[var(--muted)]">
              {dict.about.familyPhotoCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          {dict.about.workflowTitle}
        </h2>
        <p className="mt-2 text-[var(--muted)]">{dict.about.workflowIntro}</p>

        <ol className="relative mt-10 space-y-0">
          {dict.about.workflowSteps.map((step, index) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
              {index < dict.about.workflowSteps.length - 1 && (
                <span
                  className="absolute left-[15px] top-8 h-[calc(100%-1rem)] w-px bg-[var(--border)]"
                  aria-hidden
                />
              )}
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white">
                {index + 1}
              </span>
              <div className="min-w-0 pt-0.5">
                <h3 className="font-semibold text-[var(--ink)]">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-[var(--muted)]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-6">
          <h3 className="font-serif text-lg font-bold text-[var(--ink)]">
            {dict.about.principlesTitle}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {dict.about.principles.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--muted)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-[var(--border)] px-4 py-16">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
            {dict.about.writingTeam}
          </h2>
          <Link
            href={localePath(locale, "/authors")}
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            {dict.about.viewAll}
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {writers.slice(0, 6).map((author) => (
            <AuthorCard key={author.slug} author={author} locale={locale} dict={dict} />
          ))}
        </div>

        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
            {dict.about.illustrationTeam}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {illustrators.map((author) => (
              <AuthorCard key={author.slug} author={author} locale={locale} dict={dict} />
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
            {dict.about.join}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[var(--muted)]">{dict.about.joinBody}</p>
          <a
            href="mailto:hello@stromlands.org"
            className="mt-6 inline-block rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            hello@stromlands.org
          </a>
        </div>
      </section>

      <NewsletterSection locale={locale} dict={dict} />
    </>
  );
}
