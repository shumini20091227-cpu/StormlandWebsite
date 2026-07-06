import { colleges, type CollegeId } from "./colleges";

export type BadgeId = CollegeId;

export type Badge = {
  id: BadgeId;
  label: string;
  labelEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  collegeId: CollegeId;
};

/** College crest badges — one per house */
export const badges: Badge[] = colleges.map((college) => ({
  id: college.id,
  label: college.nameZh,
  labelEn: college.name,
  description: college.mottoZh,
  descriptionEn: college.motto,
  image: college.crest,
  collegeId: college.id,
}));

export function getBadgeLabel(badge: Badge, locale: "zh" | "en"): string {
  return locale === "en" ? badge.labelEn : badge.label;
}

export function getBadgeDescription(badge: Badge, locale: "zh" | "en"): string {
  return locale === "en" ? badge.descriptionEn : badge.description;
}

/** Members unlock their own college crest on join */
export function getUserEarnedBadgeIds(
  _userId: number,
  collegeId?: CollegeId | null
): BadgeId[] {
  return collegeId ? [collegeId] : [];
}
