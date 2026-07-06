import type { Locale } from "@/i18n/config";
import { getDb } from "@/lib/db";
import { isValidEmail, sendThankYouEmail } from "@/lib/email";

export type SubscribeError =
  | "invalid_email"
  | "already_subscribed"
  | "email_not_configured"
  | "send_failed";

export type SubscribeResult =
  | { ok: true; alreadySubscribed: boolean }
  | { ok: false; error: SubscribeError };

export function subscribeNewsletter(
  rawEmail: string,
  locale: Locale
): Promise<SubscribeResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!isValidEmail(email)) {
    return Promise.resolve({ ok: false, error: "invalid_email" });
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM newsletter_subscribers WHERE email = ?")
    .get(email) as { id: number } | undefined;

  if (existing) {
    return Promise.resolve({ ok: true, alreadySubscribed: true });
  }

  return sendThankYouEmail(email, locale).then((sendResult) => {
    if (!sendResult.ok) {
      return {
        ok: false as const,
        error:
          sendResult.reason === "not_configured"
            ? "email_not_configured"
            : "send_failed",
      };
    }

    db.prepare(
      "INSERT INTO newsletter_subscribers (email, locale) VALUES (?, ?)"
    ).run(email, locale);

    return { ok: true as const, alreadySubscribed: false };
  });
}
