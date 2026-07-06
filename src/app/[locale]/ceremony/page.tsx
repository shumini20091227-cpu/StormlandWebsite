import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CeremonyQuiz } from "@/components/CeremonyQuiz";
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
    title: dict.ceremony.title,
    description: dict.ceremony.body,
  };
}

export default async function CeremonyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const user = await getSessionUser();

  if (!user) {
    redirect(localePath(locale, "/login"));
  }

  if (user.ceremonyCompleted) {
    redirect(localePath(locale, "/achievements"));
  }

  return (
    <CeremonyQuiz
      locale={locale}
      copy={{
        kicker: dict.ceremony.kicker,
        title: dict.ceremony.title,
        body: dict.ceremony.body,
        sorting: dict.ceremony.sorting,
        revealed: dict.ceremony.revealed,
        enterArchipelago: dict.ceremony.enterArchipelago,
        errors: dict.ceremony.errors,
      }}
      username={user.username}
    />
  );
}
