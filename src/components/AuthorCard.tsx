import Image from "next/image";
import Link from "next/link";
import type { Author } from "@/data/authors";
import { getAuthorFieldsLabel } from "@/data/authors";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/utils";
import { StickLogo } from "./StickFigures";

const sizeClasses = {
  sm: "h-14 w-14",
  md: "h-20 w-20",
  lg: "h-28 w-28",
  xl: "h-44 w-44",
};

export function AuthorAvatar({
  author,
  size = "md",
}: {
  author: Author;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const box = sizeClasses[size];

  if (author.avatar) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-xl border-2 border-dashed border-[var(--border)] bg-white ${box}`}
      >
        <Image
          src={author.avatar}
          alt={`${author.name} stick figure`}
          fill
          className="object-contain p-1"
          sizes={size === "xl" ? "176px" : size === "lg" ? "112px" : "80px"}
        />
      </div>
    );
  }

  const initial = author.name.charAt(0).toUpperCase();

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[var(--border)] bg-[var(--paper)] font-serif font-bold text-[var(--accent)] ${box} ${
        size === "sm" ? "text-lg" : size === "md" ? "text-xl" : size === "lg" ? "text-3xl" : "text-4xl"
      }`}
      aria-hidden
    >
      {initial}
    </div>
  );
}

export function AuthorCard({
  author,
  locale,
  dict,
}: {
  author: Author;
  locale: Locale;
  dict: Dictionary;
}) {
  const href =
    author.role === "writer"
      ? localePath(locale, `/authors/${author.slug}`)
      : localePath(locale, `/authors/illustrators/${author.slug}`);

  const fields = getAuthorFieldsLabel(author, locale);
  const roleLabel =
    author.role === "writer" ? dict.authors.roleWriter : dict.authors.roleIllustrator;

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl border border-[var(--border)] bg-white p-6 shadow-sm transition-all hover:border-[var(--accent)]/25 hover:shadow-md"
    >
      <div className="flex items-start gap-4">
        <AuthorAvatar author={author} size="md" />
        <div className="min-w-0">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {roleLabel}
          </span>
          <h3 className="mt-1 font-serif text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)]">
            {author.name}
          </h3>
          {fields ? (
            <p className="mt-1 text-sm text-[var(--muted)]">{fields}</p>
          ) : null}
        </div>
      </div>
      {author.bio ? (
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
          {locale === "en" ? author.bioEn || author.bio : author.bio}
        </p>
      ) : null}
    </Link>
  );
}

export function TeamSection() {
  return (
    <div className="flex items-center gap-2 text-[var(--muted)]">
      <StickLogo className="h-5 w-5 text-[var(--accent)]" />
      <span className="text-sm">Stormlands</span>
    </div>
  );
}
