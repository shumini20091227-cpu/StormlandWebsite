export type CollegeId = "astrae" | "ferrum" | "logia" | "nereon";

export type College = {
  id: CollegeId;
  name: string;
  nameZh: string;
  emoji: string;
  wordEn: string;
  wordZh: string;
  motto: string;
  mottoZh: string;
  meaningZh: string;
  meaningEn: string;
  keywords: string[];
  /** College crest image in /public */
  crest: string;
  /** Brand color for cards & accents */
  color: string;
  colorSoft: string;
  /** Island hover fill */
  hover: string;
  hoverStroke: string;
  /** Position in Wonder → Reason → Create → Insight cycle (1–4) */
  cycleOrder: number;
};

/** Legacy IDs from an earlier schema — mapped on read */
const LEGACY_COLLEGE_MAP: Record<string, CollegeId> = {
  stem: "ferrum",
  life: "nereon",
  mind: "nereon",
  humanities: "logia",
  general: "astrae",
};

export const colleges: College[] = [
  {
    id: "astrae",
    name: "Astrae",
    nameZh: "阿斯特莱学院",
    emoji: "🔭",
    wordEn: "Wonder",
    wordZh: "好奇",
    motto: "Every discovery begins with wonder.",
    mottoZh: "仰望星辰，探索无限可能",
    meaningZh: "面对未知时的惊叹与想象，探索无限可能。",
    meaningEn:
      "Not mere curiosity — the awe and imagination that meet the unknown.",
    keywords: ["Wonder", "Curiosity", "Imagination", "Possibility"],
    crest: "/badges/astrae.png",
    color: "#1b4d3e",
    colorSoft: "#e8f2ee",
    hover: "#1b4d3e",
    hoverStroke: "#123528",
    cycleOrder: 1,
  },
  {
    id: "logia",
    name: "Logia",
    nameZh: "洛吉亚学院",
    emoji: "🧩",
    wordEn: "Reason",
    wordZh: "求真",
    motto: "Truth survives every question.",
    mottoZh: "追问本质，推理真相",
    meaningZh: "不断追问、验证与推理，用逻辑寻找真理。",
    meaningEn: "Not cleverness — relentless questioning, proof, and reasoning.",
    keywords: ["Reason", "Logic", "Truth", "Wisdom"],
    crest: "/badges/logia.png",
    color: "#7a1f2e",
    colorSoft: "#f8ecee",
    hover: "#7a1f2e",
    hoverStroke: "#5c1622",
    cycleOrder: 2,
  },
  {
    id: "ferrum",
    name: "Ferrum",
    nameZh: "费鲁姆学院",
    emoji: "⚙️",
    wordEn: "Create",
    wordZh: "创造",
    motto: "Ideas become reality.",
    mottoZh: "创造之手，改变世界",
    meaningZh: "把脑洞变成现实，将想法铸造成果。",
    meaningEn: "Turning wild ideas into things that exist in the world.",
    keywords: ["Create", "Build", "Engineer", "Invent"],
    crest: "/badges/ferrum.png",
    color: "#1a2f5c",
    colorSoft: "#e9eef8",
    hover: "#1a2f5c",
    hoverStroke: "#122242",
    cycleOrder: 3,
  },
  {
    id: "nereon",
    name: "Nereon",
    nameZh: "涅瑞昂学院",
    emoji: "🌊",
    wordEn: "Insight",
    wordZh: "洞察",
    motto: "To understand the world, first understand people.",
    mottoZh: "洞察人心，理解世界",
    meaningZh: "观察人与社会，理解现象背后的规律。",
    meaningEn: "Observing people and society to see the patterns beneath.",
    keywords: ["Insight", "Observe", "Empathy", "Society"],
    crest: "/badges/nereon.png",
    color: "#b8860b",
    colorSoft: "#faf4e4",
    hover: "#b8860b",
    hoverStroke: "#8a6508",
    cycleOrder: 4,
  },
];

const collegeById = new Map(colleges.map((college) => [college.id, college]));

export const explorationCycle = [...colleges].sort(
  (a, b) => a.cycleOrder - b.cycleOrder
);

export function normalizeCollegeId(
  id: string | null | undefined
): CollegeId | null {
  if (!id) return null;
  if (collegeById.has(id as CollegeId)) return id as CollegeId;
  return LEGACY_COLLEGE_MAP[id] ?? null;
}

export function isCollegeId(value: string): value is CollegeId {
  return collegeById.has(value as CollegeId);
}

export function getCollege(id: CollegeId | string | null | undefined): College {
  const normalized = normalizeCollegeId(id);
  if (normalized) return collegeById.get(normalized)!;
  return collegeById.get("astrae")!;
}

export function getCollegeLabel(id: CollegeId, locale: "zh" | "en"): string {
  const college = getCollege(id);
  if (locale === "en") {
    return `${college.name} · ${college.wordEn}`;
  }
  return `${college.nameZh} · ${college.wordZh}`;
}

export function getCollegeName(id: CollegeId, locale: "zh" | "en"): string {
  const college = getCollege(id);
  return locale === "en" ? college.name : college.nameZh;
}

export function getCollegeWord(id: CollegeId, locale: "zh" | "en"): string {
  const college = getCollege(id);
  return locale === "en" ? college.wordEn : college.wordZh;
}

export function getCollegeMotto(id: CollegeId, locale: "zh" | "en"): string {
  const college = getCollege(id);
  return locale === "en" ? college.motto : college.mottoZh;
}

export function getCollegeMeaning(id: CollegeId, locale: "zh" | "en"): string {
  const college = getCollege(id);
  return locale === "en" ? college.meaningEn : college.meaningZh;
}

export function getCollegeIslandColors(id: CollegeId | string | null | undefined) {
  if (!normalizeCollegeId(id)) {
    return {
      hover: "#b01f32",
      hoverStroke: "#8f1828",
    };
  }
  const college = getCollege(id);
  return {
    hover: college.hover,
    hoverStroke: college.hoverStroke,
  };
}
