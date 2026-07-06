import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";
import {
  getSectionLabel,
  sectionPath,
  sections,
  type SectionId,
} from "@/data/sections";
import { StickLogo, StickWave } from "./StickFigures";

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--paper)] text-[var(--ink)]">
      <StickWave className="h-8 w-full text-[var(--border)]" />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <StickLogo className="h-8 w-8 text-[var(--accent)]" />
            <span className="font-serif text-xl font-bold">Stormlands</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
            {dict.footer.tagline}
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            {dict.footer.sections}
          </h3>
          <ul className="mt-4 space-y-2">
            {sections.map((sec) => (
              <li key={sec.id}>
                <Link
                  href={sectionPath(locale, sec.id as SectionId)}
                  className="text-sm text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                >
                  {getSectionLabel(sec.id, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            {dict.footer.site}
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href={localePath(locale, "/articles")}
                className="text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {dict.nav.articles}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/authors")}
                className="text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {dict.nav.authors}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/about")}
                className="text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link
                href={`${localePath(locale, "/about")}#subscribe`}
                className="text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {dict.footer.subscribe}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--border)] px-4 py-6 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {dict.footer.copyright}
      </div>
    </footer>
  );
}
