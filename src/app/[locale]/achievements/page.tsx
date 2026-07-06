import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeGrid } from "@/components/achievements/BadgeGrid";
import {
  CollegesOverview,
  ExplorationCycle,
  UserCollegeCard,
} from "@/components/achievements/CollegePanel";
import { AuthorAvatar } from "@/components/AuthorCard";
import {
  getAuthorHighlights,
  getWriters,
} from "@/data/authors";
import { articles } from "@/data/articles";
import type { CollegeId } from "@/data/colleges";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";
import { getSessionUser } from "@/lib/auth";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return {
    title: dict.achievements.title,
    description: dict.achievements.body,
  };
}

export default async function AchievementsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const user = await getSessionUser();

  const writers = getWriters();
  const writersWithHighlights = writers.filter((w) => {
    const highlights = getAuthorHighlights(w, locale);
    return highlights && highlights.length > 0;
  });

  const collegeId = (user?.collegeId ?? null) as CollegeId | null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href={localePath(locale)}
        className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
      >
        {dict.achievements.backToArchipelago}
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {dict.section.landedOn} · {dict.nav.achievements}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[var(--ink)]">
          {dict.achievements.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">{dict.achievements.body}</p>
      </header>

      {user && collegeId ? (
        <section className="mt-10">
          <UserCollegeCard
            collegeId={collegeId}
            locale={locale}
            username={user.username}
            memberLabel={dict.achievements.yourCollege}
          />
        </section>
      ) : (
        <section className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-6 text-center">
          <p className="font-serif text-lg font-semibold text-[var(--ink)]">
            {dict.achievements.loginPrompt}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link
              href={localePath(locale, "/login")}
              className="rounded-lg border border-[var(--border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {dict.nav.login}
            </Link>
            <Link
              href={localePath(locale, "/register")}
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
            >
              {dict.nav.register}
            </Link>
          </div>
        </section>
      )}

      <section className="mt-10">
        <ExplorationCycle
          locale={locale}
          activeCollegeId={collegeId}
          cycleLabel={dict.achievements.cycleTitle}
          cycleHint={dict.achievements.cycleHint}
        />
      </section>

      <section className="mt-10">
        <BadgeGrid
          locale={locale}
          userId={user?.id}
          collegeId={collegeId ?? undefined}
          title={dict.achievements.badgesTitle}
          emptyHint={dict.achievements.badgesEmpty}
          lockedLabel={dict.achievements.badgeLocked}
          yoursLabel={dict.achievements.badgeYours}
        />
      </section>

      {!user ? (
        <section className="mt-12">
          <CollegesOverview locale={locale} title={dict.achievements.collegesTitle} />
        </section>
      ) : null}

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[var(--accent)]">
            {articles.length}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {dict.achievements.statArticles}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[var(--accent)]">
            {writers.length}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {dict.achievements.statWriters}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-5 text-center">
          <p className="font-serif text-3xl font-bold text-[var(--accent)]">6</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {dict.achievements.statIslands}
          </p>
        </div>
      </div>

      <section className="mt-12 border-t border-[var(--border)] pt-12">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">
          {dict.achievements.teamHighlights}
        </h2>
        <div className="mt-6 space-y-6">
          {writersWithHighlights.map((author) => {
            const highlights = getAuthorHighlights(author, locale) ?? [];
            return (
              <article
                key={author.slug}
                className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <AuthorAvatar author={author} size="md" />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[var(--ink)]">
                      {author.name}
                    </h3>
                    <Link
                      href={localePath(locale, `/authors/${author.slug}`)}
                      className="text-sm text-[var(--accent)] hover:underline"
                    >
                      {dict.achievements.viewProfile}
                    </Link>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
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
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
