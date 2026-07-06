"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";

export function CeremonyGuard({
  locale,
  needsCeremony,
  children,
}: {
  locale: Locale;
  needsCeremony: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!needsCeremony) return;
    const onCeremony = pathname.includes("/ceremony");
    const onAuth =
      pathname.includes("/login") || pathname.includes("/register");
    if (!onCeremony && !onAuth) {
      router.replace(localePath(locale, "/ceremony"));
    }
  }, [needsCeremony, pathname, locale, router]);

  return <>{children}</>;
}
