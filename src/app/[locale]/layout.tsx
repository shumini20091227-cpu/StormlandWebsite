import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CeremonyGuard } from "@/components/CeremonyGuard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HtmlLang } from "@/components/HtmlLang";
import { isValidLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSessionUser } from "@/lib/auth";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.defaultTitle,
    description: dict.meta.defaultDescription,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const user = await getSessionUser();

  return (
    <CeremonyGuard
      locale={locale}
      needsCeremony={Boolean(user && !user.ceremonyCompleted)}
    >
      <HtmlLang locale={locale} />
      <Header locale={locale} dict={dict} user={user} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} dict={dict} />
    </CeremonyGuard>
  );
}
