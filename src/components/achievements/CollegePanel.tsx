import Image from "next/image";
import {
  explorationCycle,
  getCollege,
  getCollegeMeaning,
  getCollegeMotto,
  getCollegeName,
  getCollegeWord,
  type College,
  type CollegeId,
} from "@/data/colleges";
import type { Locale } from "@/i18n/config";

export function ExplorationCycle({
  locale,
  activeCollegeId,
  cycleLabel,
  cycleHint,
}: {
  locale: Locale;
  activeCollegeId?: CollegeId | null;
  cycleLabel: string;
  cycleHint: string;
}) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--paper)] p-6">
      <h2 className="font-serif text-lg font-bold text-[var(--ink)]">{cycleLabel}</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">{cycleHint}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {explorationCycle.map((college, index) => (
          <div key={college.id} className="flex items-center gap-2 sm:gap-3">
            <CycleNode
              college={college}
              locale={locale}
              active={college.id === activeCollegeId}
            />
            {index < explorationCycle.length - 1 ? (
              <span className="text-lg text-[var(--muted)]" aria-hidden>
                →
              </span>
            ) : (
              <span className="hidden text-lg text-[var(--muted)] sm:inline" aria-hidden>
                ↻
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function CycleNode({
  college,
  locale,
  active,
}: {
  college: College;
  locale: Locale;
  active: boolean;
}) {
  const word = getCollegeWord(college.id, locale);

  return (
    <div
      className={`flex min-w-[5rem] flex-col items-center rounded-xl border-2 px-2 py-2 text-center transition-all ${
        active ? "" : "border-transparent opacity-70"
      }`}
      style={
        active
          ? {
              backgroundColor: college.colorSoft,
              borderColor: college.color,
            }
          : undefined
      }
    >
      <Image
        src={college.crest}
        alt=""
        width={56}
        height={56}
        className="h-12 w-12 object-contain"
      />
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
        {college.name}
      </span>
      <span
        className="mt-0.5 font-serif text-sm font-bold"
        style={{ color: active ? college.color : "var(--ink)" }}
      >
        {word}
      </span>
    </div>
  );
}

export function UserCollegeCard({
  collegeId,
  locale,
  username,
  memberLabel,
}: {
  collegeId: CollegeId;
  locale: Locale;
  username: string;
  memberLabel: string;
}) {
  const college = getCollege(collegeId);
  const name = getCollegeName(collegeId, locale);
  const word = getCollegeWord(collegeId, locale);
  const motto = getCollegeMotto(collegeId, locale);
  const meaning = getCollegeMeaning(collegeId, locale);

  return (
    <article
      className="overflow-hidden rounded-2xl border bg-white shadow-sm"
      style={{ borderColor: `${college.color}33` }}
    >
      <div
        className="grid gap-6 px-6 py-8 md:grid-cols-[minmax(0,1fr)_200px] md:items-center"
        style={{
          background: `linear-gradient(135deg, ${college.color} 0%, ${college.hoverStroke} 100%)`,
        }}
      >
        <div className="text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
            {memberLabel}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold md:text-4xl">{name}</h2>
          <p className="mt-2 text-lg font-medium opacity-95">
            {word}
            <span className="mx-2 opacity-50">·</span>
            <span className="font-normal opacity-90">{college.wordEn}</span>
          </p>
          <p className="mt-2 text-sm opacity-85">@{username}</p>
          <blockquote className="mt-6 border-l-2 border-white/40 pl-4 font-serif text-base italic opacity-95">
            &ldquo;{motto}&rdquo;
          </blockquote>
        </div>
        <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-2xl bg-white/95 p-3 shadow-lg md:h-48 md:w-48">
          <Image
            src={college.crest}
            alt={name}
            width={180}
            height={180}
            className="h-full w-full object-contain"
            priority
          />
        </div>
      </div>
      <div className="px-6 py-5">
        <p className="text-sm leading-relaxed text-[var(--muted)]">{meaning}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {college.keywords.map((keyword) => (
            <span
              key={keyword}
              className="rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: college.colorSoft,
                color: college.color,
              }}
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function CollegesOverview({
  locale,
  title,
}: {
  locale: Locale;
  title: string;
}) {
  return (
    <section>
      <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {explorationCycle.map((college) => (
          <div
            key={college.id}
            className="flex gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-sm"
          >
            <div className="h-24 w-24 shrink-0">
              <Image
                src={college.crest}
                alt={getCollegeName(college.id, locale)}
                width={96}
                height={96}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-lg font-bold text-[var(--ink)]">
                {getCollegeName(college.id, locale)}
              </h3>
              <p className="text-sm font-medium" style={{ color: college.color }}>
                {getCollegeWord(college.id, locale)}
                <span className="text-[var(--muted)]"> · {college.wordEn}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {getCollegeMotto(college.id, locale)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
