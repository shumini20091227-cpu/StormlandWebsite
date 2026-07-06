import Image from "next/image";
import {
  badges,
  getBadgeDescription,
  getBadgeLabel,
  getUserEarnedBadgeIds,
  type BadgeId,
} from "@/data/badges";
import { getCollege, getCollegeWord, type CollegeId } from "@/data/colleges";
import type { Locale } from "@/i18n/config";

export function BadgeGrid({
  locale,
  userId,
  collegeId,
  title,
  emptyHint,
  lockedLabel,
  yoursLabel,
}: {
  locale: Locale;
  userId?: number;
  collegeId?: CollegeId;
  title: string;
  emptyHint: string;
  lockedLabel: string;
  yoursLabel: string;
}) {
  const earnedIds = userId
    ? new Set(getUserEarnedBadgeIds(userId, collegeId))
    : new Set<BadgeId>();

  const sortedBadges = [...badges].sort((a, b) => {
    if (!collegeId) return 0;
    if (a.collegeId === collegeId && b.collegeId !== collegeId) return -1;
    if (b.collegeId === collegeId && a.collegeId !== collegeId) return 1;
    return 0;
  });

  return (
    <section>
      <h2 className="font-serif text-2xl font-bold text-[var(--ink)]">{title}</h2>
      {!userId ? (
        <p className="mt-2 text-sm text-[var(--muted)]">{emptyHint}</p>
      ) : null}
      <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {sortedBadges.map((badge) => {
          const earned = earnedIds.has(badge.id);
          const college = getCollege(badge.collegeId);
          const isYours = collegeId === badge.collegeId;

          return (
            <article
              key={badge.id}
              className={`flex flex-col items-center rounded-2xl border bg-white p-4 text-center shadow-sm transition-all ${
                earned
                  ? "border-solid shadow-md"
                  : "border-dashed border-[var(--border)] opacity-55 grayscale"
              }`}
              style={
                earned
                  ? {
                      borderColor: `${college.color}55`,
                      backgroundColor: college.colorSoft,
                    }
                  : undefined
              }
              title={getBadgeDescription(badge, locale)}
            >
              <div className="relative aspect-square w-full max-w-[11rem]">
                <Image
                  src={badge.image}
                  alt={getBadgeLabel(badge, locale)}
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
              <h3
                className={`mt-3 font-serif text-sm font-bold sm:text-base ${
                  earned ? "text-[var(--ink)]" : "text-[var(--muted)]"
                }`}
              >
                {getBadgeLabel(badge, locale)}
              </h3>
              <p className="mt-1 text-xs font-medium" style={{ color: college.color }}>
                {getCollegeWord(badge.collegeId, locale)}
              </p>
              {isYours && earned ? (
                <p
                  className="mt-2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white"
                  style={{ backgroundColor: college.color }}
                >
                  {yoursLabel}
                </p>
              ) : !earned ? (
                <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
                  {lockedLabel}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
