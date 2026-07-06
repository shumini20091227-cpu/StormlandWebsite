import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Newsletter } from "./Newsletter";

export function NewsletterSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return <Newsletter locale={locale} copy={dict.newsletter} />;
}
