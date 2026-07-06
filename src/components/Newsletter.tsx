"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { NewsletterCopy } from "@/i18n/get-dictionary";

type SubscribeErrorCode =
  | "invalid_email"
  | "network"
  | "send_failed"
  | "email_not_configured";

export function Newsletter({
  locale,
  copy,
}: {
  locale: Locale;
  copy: NewsletterCopy;
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<SubscribeErrorCode | null>(null);
  const [errorHint, setErrorHint] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSuccess(null);
    setError(null);
    setErrorHint(null);
    setLoading(true);

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        error?: SubscribeErrorCode;
        hint?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "network");
        setErrorHint(data.hint ?? null);
        return;
      }

      setSuccess(
        data.alreadySubscribed ? copy.alreadySubscribed : copy.success
      );
      if (!data.alreadySubscribed) {
        setEmail("");
      }
    } catch {
      setError("network");
    } finally {
      setLoading(false);
    }
  }

  const errorMessage = error ? copy.errors[error] ?? copy.errors.network : null;

  return (
    <section
      id="subscribe"
      className="border-y border-[var(--border)] bg-[var(--accent-soft)] py-12"
    >
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2 className="font-serif text-2xl font-bold text-[var(--ink)] md:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{copy.body}</p>
        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={copy.placeholder}
            disabled={loading}
            className="rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 disabled:opacity-60 sm:w-72"
            aria-label={copy.placeholder}
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? copy.submitting : copy.submit}
          </button>
        </form>
        {success ? (
          <p className="mt-4 text-sm font-medium text-[var(--accent)]">{success}</p>
        ) : null}
        {errorMessage ? (
          <div className="mt-4 space-y-1">
            <p className="text-sm text-[var(--accent)]">{errorMessage}</p>
            {errorHint ? (
              <p className="text-xs text-[var(--muted)]">{errorHint}</p>
            ) : null}
          </div>
        ) : null}
        <p className="mt-4 text-xs text-[var(--muted)]">{copy.disclaimer}</p>
      </div>
    </section>
  );
}
