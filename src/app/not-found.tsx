import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="font-serif text-6xl font-bold text-[var(--accent)]">404</p>
      <h1 className="mt-4 font-serif text-2xl font-bold text-[var(--ink)]">
        页面走丢了 / Page not found
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        也许火柴人把它画到别的宇宙去了。
      </p>
      <Link
        href={localePath(defaultLocale)}
        className="mt-8 rounded bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]"
      >
        返回首页 / Home
      </Link>
    </div>
  );
}
