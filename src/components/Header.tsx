import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";
import type { SessionUser } from "@/lib/auth";
import { SiteLogo } from "./SiteLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LogoutButton } from "./LogoutButton";

export function Header({
  locale,
  dict,
  user,
}: {
  locale: Locale;
  dict: Dictionary;
  user: SessionUser | null;
}) {
  const navLinks = [
    { href: localePath(locale), label: dict.nav.home },
    { href: localePath(locale, "/articles"), label: dict.nav.articles },
    { href: localePath(locale, "/authors"), label: dict.nav.authors },
    { href: localePath(locale, "/about"), label: dict.nav.about },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <div className="border-b border-[var(--border)] bg-[var(--paper)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs tracking-wide">
          <span className="hidden font-medium text-[var(--accent)] sm:inline">
            {dict.nav.tagline}
          </span>
          <div className="ml-auto flex items-center gap-4">
            <Link
              href={`${localePath(locale, "/about")}#subscribe`}
              className="hidden font-medium text-[var(--muted)] underline-offset-2 transition-colors hover:text-[var(--accent)] sm:inline"
            >
              {dict.nav.subscribe}
            </Link>
            <LanguageSwitcher locale={locale} labels={dict.language} />
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href={localePath(locale)} className="group flex items-center gap-3">
          <SiteLogo className="h-10 w-auto object-contain transition-transform group-hover:scale-105" />
          <div>
            <span className="font-serif text-2xl font-bold tracking-tight text-[var(--ink)]">
              Stormlands
            </span>
            <span className="ml-2 hidden text-xs uppercase tracking-widest text-[var(--muted)] sm:inline">
              {dict.meta.scienceWriting}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-3 border-l border-[var(--border)] pl-6">
              <span className="text-sm font-semibold text-[var(--accent)]">
                {user.username}
              </span>
              <LogoutButton
                logoutLabel={dict.auth.logout}
                submittingLabel={dict.auth.submitting}
                redirectTo={localePath(locale)}
              />
            </div>
          ) : (
            <div className="flex items-center gap-3 border-l border-[var(--border)] pl-6">
              <Link
                href={localePath(locale, "/login")}
                className="text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {dict.nav.login}
              </Link>
              <Link
                href={localePath(locale, "/register")}
                className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
              >
                {dict.nav.register}
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
