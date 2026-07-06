"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { AuthCopy } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";

type AuthMode = "login" | "register";

type AuthErrorCode =
  | "invalid_username"
  | "invalid_password"
  | "username_taken"
  | "invalid_credentials"
  | "network";

type AuthUser = {
  ceremonyCompleted: boolean;
};

export function AuthForm({
  mode,
  locale,
  copy,
  redirectTo,
}: {
  mode: AuthMode;
  locale: Locale;
  copy: AuthCopy;
  redirectTo: string;
}) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<AuthErrorCode | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === "register" && password !== confirmPassword) {
      setError("invalid_password");
      return;
    }

    setLoading(true);
    try {
      const endpoint = mode === "register" ? "/api/auth/register" : "/api/auth/login";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = (await response.json()) as {
        error?: AuthErrorCode;
        user?: AuthUser;
      };

      if (!response.ok) {
        setError(data.error ?? "network");
        return;
      }

      const nextPath =
        data.user && !data.user.ceremonyCompleted
          ? localePath(locale, "/ceremony")
          : redirectTo;

      router.push(nextPath);
      router.refresh();
    } catch {
      setError("network");
    } finally {
      setLoading(false);
    }
  }

  const errorMessage = error ? copy.errors[error] ?? copy.errors.network : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="username" className="block text-sm font-medium text-[var(--ink)]">
          {copy.username}
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          required
          minLength={3}
          maxLength={24}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
          placeholder={copy.usernamePlaceholder}
        />
        <p className="mt-2 text-xs text-[var(--muted)]">{copy.usernameHint}</p>
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-[var(--ink)]">
          {copy.password}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
          placeholder={copy.passwordPlaceholder}
        />
        <p className="mt-2 text-xs text-[var(--muted)]">{copy.passwordHint}</p>
      </div>

      {mode === "register" ? (
        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-[var(--ink)]"
          >
            {copy.confirmPassword}
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-2 w-full rounded-lg border border-[var(--border)] bg-white px-4 py-3 text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
            placeholder={copy.confirmPasswordPlaceholder}
          />
          <p className="mt-2 text-xs text-[var(--muted)]">{copy.ceremonyHint}</p>
        </div>
      ) : null}

      {errorMessage ? (
        <p className="rounded-lg bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? copy.submitting : mode === "register" ? copy.registerSubmit : copy.loginSubmit}
      </button>
    </form>
  );
}
