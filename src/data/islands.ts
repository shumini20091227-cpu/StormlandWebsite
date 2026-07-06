import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/utils";
import type { SectionId } from "./sections";
import { sectionPath } from "./sections";

export type MetaIslandId = "about" | "achievements";
export type IslandId = SectionId | MetaIslandId;

export type IslandConfig = {
  id: IslandId;
  kind: "section" | "page";
  /** Tailwind absolute placement: left, top, width */
  position: string;
  iconScale: string;
  size?: "default" | "large";
};

/**
 * Organic archipelago layout (reference: STORMLANDS ARCHIPELAGO map)
 * Centers: regular 50,50 · what-if 25,25 · how-to 70,25
 * special 25,70 · about 65,85 · achievements 80,55
 */
export const islands: IslandConfig[] = [
  {
    id: "regular",
    kind: "section",
    size: "large",
    position: "left-[30.5%] top-[23%] w-[39%]",
    iconScale: "h-12 w-12 sm:h-14 sm:w-14",
  },
  {
    id: "what-if",
    kind: "section",
    position: "left-[11%] top-[5%] w-[28.5%]",
    iconScale: "h-10 w-10 sm:h-11 sm:w-11",
  },
  {
    id: "how-to",
    kind: "section",
    position: "left-[57%] top-[7%] w-[25.5%]",
    iconScale: "h-10 w-10 sm:h-11 sm:w-11",
  },
  {
    id: "special",
    kind: "section",
    position: "left-[8%] top-[48%] w-[28.5%]",
    iconScale: "h-10 w-10 sm:h-11 sm:w-11",
  },
  {
    id: "about",
    kind: "page",
    position: "left-[54%] top-[62%] w-[28.5%]",
    iconScale: "h-10 w-10 sm:h-11 sm:w-11",
  },
  {
    id: "achievements",
    kind: "page",
    position: "left-[70%] top-[37%] w-[25.5%]",
    iconScale: "h-11 w-11 sm:h-12 sm:w-12",
  },
];

export function islandHref(locale: Locale, id: IslandId): string {
  if (id === "about") return localePath(locale, "/about");
  if (id === "achievements") return localePath(locale, "/achievements");
  return sectionPath(locale, id);
}

export function isSectionIsland(id: IslandId): id is SectionId {
  return id !== "about" && id !== "achievements";
}
