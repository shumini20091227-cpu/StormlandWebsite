import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";

export type SectionId = "regular" | "what-if" | "how-to" | "special";

export const sections: {
  id: SectionId;
  label: string;
  labelEn: string;
  description: string;
  descriptionEn: string;
}[] = [
  {
    id: "regular",
    label: "常规科普",
    labelEn: "Regular Science",
    description: "准确、清晰、有插画——日常科学话题的标准解读",
    descriptionEn: "Clear, accurate explainers for everyday science — always with stick figures",
  },
  {
    id: "what-if",
    label: "What If",
    labelEn: "What If",
    description: "大胆假设，小心推演——思想实验与脑洞问题",
    descriptionEn: "Bold hypotheticals, careful reasoning — thought experiments and what-ifs",
  },
  {
    id: "how-to",
    label: "How To",
    labelEn: "How To",
    description: "弄懂机制，学会判断——实验、模型与实用视角",
    descriptionEn: "Understand mechanisms and read the world — models, experiments, and how things work",
  },
  {
    id: "special",
    label: "特别企划",
    labelEn: "Special Features",
    description: "插画组深度稿件、系列专题与编辑部策划",
    descriptionEn: "Illustration-team deep dives, series, and editorial features",
  },
];

export function getSectionLabel(id: SectionId, locale: Locale): string {
  const section = sections.find((s) => s.id === id);
  if (!section) return id;
  return locale === "en" ? section.labelEn : section.label;
}

export function getSectionDescription(id: SectionId, locale: Locale): string {
  const section = sections.find((s) => s.id === id);
  if (!section) return "";
  return locale === "en" ? section.descriptionEn : section.description;
}

export function sectionPath(locale: Locale, id: SectionId): string {
  return localePath(locale, `/sections/${id}`);
}
