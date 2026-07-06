"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/utils";

export function LanguageSwitcher({
  locale,
  labels,
}: {
  locale: Locale;
  labels: { zh: string; en: string };
}) {
  const pathname = usePathname();
  const router = useRouter();

  function setLocale(next: Locale) {
    if (next === locale) return;
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=31536000`;
    router.push(switchLocalePath(pathname, next));
  }

  return (
    <div className="flex items-center rounded-full border border-[var(--border)] bg-white p-0.5 text-xs">
      {(["zh", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
            locale === code
              ? "bg-[var(--accent)] text-white"
              : "text-[var(--muted)] hover:text-[var(--accent)]"
          }`}
          aria-pressed={locale === code}
        >
          {labels[code]}
        </button>
      ))}
    </div>
  );
}
