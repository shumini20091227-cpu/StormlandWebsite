import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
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
    title: dict.auth.loginTitle,
    description: dict.auth.loginBody,
  };
}

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const user = await getSessionUser();

  if (user) {
    redirect(
      user.ceremonyCompleted
        ? localePath(locale)
        : localePath(locale, "/ceremony")
    );
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl border border-[var(--border)] bg-white p-8 shadow-sm">
        <h1 className="font-serif text-3xl font-bold text-[var(--ink)]">
          {dict.auth.loginTitle}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {dict.auth.loginBody}
        </p>

        <div className="mt-8">
          <AuthForm
            mode="login"
            locale={locale}
            copy={dict.auth}
            redirectTo={localePath(locale)}
          />
        </div>

        <p className="mt-6 text-center text-sm text-[var(--muted)]">
          {dict.auth.noAccount}{" "}
          <Link
            href={localePath(locale, "/register")}
            className="font-semibold text-[var(--accent)] hover:underline"
          >
            {dict.auth.goRegister}
          </Link>
        </p>
      </div>
    </section>
  );
}
