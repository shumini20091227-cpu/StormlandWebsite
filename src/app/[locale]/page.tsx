import { ArchipelagoMap } from "@/components/ArchipelagoMap";
import { NewsletterSection } from "@/components/NewsletterSection";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getSessionUser } from "@/lib/auth";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const user = await getSessionUser();

  return (
    <>
      <ArchipelagoMap
        locale={locale}
        dict={dict}
        collegeId={user?.ceremonyCompleted ? user.collegeId : null}
      />
      <NewsletterSection locale={locale} dict={dict} />
    </>
  );
}
