"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  getCollege,
  getCollegeMeaning,
  getCollegeMotto,
  getCollegeName,
  getCollegeWord,
  type CollegeId,
} from "@/data/colleges";
import {
  CEREMONY_QUESTION_COUNT,
  ceremonyQuestions,
  type CeremonyChoice,
} from "@/data/sorting-ceremony";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";

export type CeremonyCopy = {
  kicker: string;
  title: string;
  body: string;
  sorting: string;
  revealed: string;
  enterArchipelago: string;
  errors: {
    network: string;
    invalid_answers: string;
    ceremony_already_done: string;
    unauthorized: string;
  };
};

export function formatCeremonyProgress(
  locale: Locale,
  current: number,
  total: number
): string {
  return locale === "en"
    ? `Question ${current} / ${total}`
    : `第 ${current} / ${total} 题`;
}

export function formatWelcomeHouse(locale: Locale, name: string): string {
  return locale === "en" ? `Welcome to ${name}` : `欢迎加入 ${name}`;
}

export function formatMemberAs(
  locale: Locale,
  username: string,
  house: string
): string {
  return locale === "en"
    ? `@${username}, you are now a member of ${house}.`
    : `@${username}，你现在是 ${house} 的一员。`;
}

export function CeremonyQuiz({
  locale,
  copy,
  username,
}: {
  locale: Locale;
  copy: CeremonyCopy;
  username: string;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CeremonyChoice[]>([]);
  const [resultCollegeId, setResultCollegeId] = useState<CollegeId | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const question = ceremonyQuestions[step];
  const progress = useMemo(
    () => ((step + (resultCollegeId ? 1 : 0)) / CEREMONY_QUESTION_COUNT) * 100,
    [step, resultCollegeId]
  );

  async function submitAnswers(finalAnswers: CeremonyChoice[]) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/ceremony", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalAnswers }),
      });
      const data = (await response.json()) as {
        error?: string;
        collegeId?: CollegeId;
      };
      if (!response.ok || !data.collegeId) {
        setError(copy.errors[data.error as keyof typeof copy.errors] ?? copy.errors.network);
        return;
      }
      setResultCollegeId(data.collegeId);
      router.refresh();
    } catch {
      setError(copy.errors.network);
    } finally {
      setLoading(false);
    }
  }

  function choose(option: CeremonyChoice) {
    if (loading || resultCollegeId) return;
    const nextAnswers = [...answers, option];
    setAnswers(nextAnswers);

    if (step < CEREMONY_QUESTION_COUNT - 1) {
      setStep((current) => current + 1);
      return;
    }

    void submitAnswers(nextAnswers);
  }

  if (resultCollegeId) {
    const college = getCollege(resultCollegeId);
    const name = getCollegeName(resultCollegeId, locale);
    const word = getCollegeWord(resultCollegeId, locale);
    const motto = getCollegeMotto(resultCollegeId, locale);
    const meaning = getCollegeMeaning(resultCollegeId, locale);

    return (
      <section className="mx-auto max-w-2xl px-4 py-12">
        <div
          className="overflow-hidden rounded-3xl border bg-white shadow-lg"
          style={{ borderColor: `${college.color}44` }}
        >
          <div
            className="px-6 py-10 text-center text-white"
            style={{
              background: `linear-gradient(145deg, ${college.color} 0%, ${college.hoverStroke} 100%)`,
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-80">
              {copy.revealed}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold md:text-4xl">
              {formatWelcomeHouse(locale, name)}
            </h1>
            <p className="mt-2 text-lg opacity-95">
              {word}
              <span className="mx-2 opacity-50">·</span>
              {college.wordEn}
            </p>
            <div className="mx-auto mt-8 flex h-52 w-52 items-center justify-center rounded-2xl bg-white/95 p-4 shadow-xl">
              <Image
                src={college.crest}
                alt={name}
                width={200}
                height={200}
                className="h-full w-full object-contain"
                priority
              />
            </div>
          </div>
          <div className="space-y-4 px-6 py-8 text-center">
            <blockquote className="font-serif text-lg italic text-[var(--ink)]">
              &ldquo;{motto}&rdquo;
            </blockquote>
            <p className="text-sm leading-relaxed text-[var(--muted)]">{meaning}</p>
            <p className="text-sm text-[var(--muted)]">
              {formatMemberAs(locale, username, name)}
            </p>
            <button
              type="button"
              onClick={() => {
                router.push(localePath(locale));
                router.refresh();
              }}
              className="mt-4 inline-flex rounded-lg px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: college.color }}
            >
              {copy.enterArchipelago}
            </button>
          </div>
        </div>
      </section>
    );
  }

  const prompt = locale === "en" ? question.promptEn : question.promptZh;

  return (
    <section className="mx-auto max-w-2xl px-4 py-12">
      <header className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
          {copy.kicker}
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold text-[var(--ink)] md:text-4xl">
          {copy.title}
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
          {copy.body}
        </p>
      </header>

      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-[var(--muted)]">
          <span>
            {formatCeremonyProgress(locale, step + 1, CEREMONY_QUESTION_COUNT)}
          </span>
          <span>{Math.round(((step + 1) / CEREMONY_QUESTION_COUNT) * 100)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--paper)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${Math.max(progress, ((step + 1) / CEREMONY_QUESTION_COUNT) * 100)}%` }}
          />
        </div>
      </div>

      <article className="mt-8 rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm md:p-8">
        <p className="whitespace-pre-line font-serif text-xl font-semibold leading-relaxed text-[var(--ink)] md:text-2xl">
          {prompt}
        </p>

        <div className="mt-8 grid gap-3">
          {question.options.map((option) => {
            const label = locale === "en" ? option.labelEn : option.labelZh;
            return (
              <button
                key={option.key}
                type="button"
                disabled={loading}
                onClick={() => choose(option.key)}
                className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--paper)] px-4 py-4 text-left transition-all hover:border-[var(--accent)] hover:bg-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-serif text-sm font-bold text-[var(--accent)] shadow-sm ring-1 ring-[var(--border)] group-hover:bg-[var(--accent)] group-hover:text-white group-hover:ring-[var(--accent)]">
                  {option.key}
                </span>
                <span className="pt-1.5 text-sm leading-relaxed text-[var(--ink)] md:text-base">
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <p className="mt-6 text-center text-sm text-[var(--muted)]">{copy.sorting}</p>
        ) : null}
        {error ? (
          <p className="mt-6 rounded-lg bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]">
            {error}
          </p>
        ) : null}
      </article>
    </section>
  );
}
