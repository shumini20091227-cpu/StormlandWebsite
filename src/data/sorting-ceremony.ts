import type { CollegeId } from "./colleges";

export type CeremonyChoice = "A" | "B" | "C" | "D";

export type CeremonyQuestion = {
  id: number;
  promptZh: string;
  promptEn: string;
  options: {
    key: CeremonyChoice;
    labelZh: string;
    labelEn: string;
  }[];
};

/** A→Astrae · B→Ferrum · C→Logia · D→Nereon */
export const CHOICE_TO_COLLEGE: Record<CeremonyChoice, CollegeId> = {
  A: "astrae",
  B: "ferrum",
  C: "logia",
  D: "nereon",
};

export const CEREMONY_QUESTION_COUNT = 7;

export const ceremonyQuestions: CeremonyQuestion[] = [
  {
    id: 1,
    promptZh: "你发现一个从未见过的洞穴。\n\n第一反应是：",
    promptEn: "You find a cave you've never seen before.\n\nYour first instinct:",
    options: [
      { key: "A", labelZh: "进去看看有什么", labelEn: "Go in and see what's there" },
      { key: "B", labelZh: "研究入口结构", labelEn: "Study how the entrance is built" },
      { key: "C", labelZh: "思考它如何形成", labelEn: "Wonder how it formed" },
      { key: "D", labelZh: "观察别人如何反应", labelEn: "Watch how others react" },
    ],
  },
  {
    id: 2,
    promptZh: "如果获得一次向外星文明提问的机会：",
    promptEn: "If you could ask an alien civilization one question:",
    options: [
      { key: "A", labelZh: "宇宙还有多少秘密？", labelEn: "How many secrets does the universe still hold?" },
      { key: "B", labelZh: "你们发明过什么？", labelEn: "What have you invented?" },
      { key: "C", labelZh: "你们如何理解真理？", labelEn: "How do you understand truth?" },
      { key: "D", labelZh: "你们如何组织社会？", labelEn: "How do you organize society?" },
    ],
  },
  {
    id: 3,
    promptZh: "你更喜欢：",
    promptEn: "You prefer:",
    options: [
      { key: "A", labelZh: "地图", labelEn: "A map" },
      { key: "B", labelZh: "工具箱", labelEn: "A toolbox" },
      { key: "C", labelZh: "棋盘", labelEn: "A chessboard" },
      { key: "D", labelZh: "日记", labelEn: "A journal" },
    ],
  },
  {
    id: 4,
    promptZh: "在 Stormlands 上最吸引你的文章是：",
    promptEn: "The Stormlands article that pulls you in most:",
    options: [
      { key: "A", labelZh: "如果人类长出翅膀？", labelEn: "What if humans grew wings?" },
      { key: "B", labelZh: "如何在火星建城市？", labelEn: "How to build a city on Mars?" },
      { key: "C", labelZh: "一百个逻辑学家的绿眼睛", labelEn: "One hundred green-eyed logicians" },
      { key: "D", labelZh: "为什么人会从众？", labelEn: "Why do people conform?" },
    ],
  },
  {
    id: 5,
    promptZh: "看到一个奇怪现象时：",
    promptEn: "When you notice something strange:",
    options: [
      { key: "A", labelZh: "我想继续探索", labelEn: "I want to keep exploring" },
      { key: "B", labelZh: "我想拆开看看", labelEn: "I want to take it apart" },
      { key: "C", labelZh: "我想解释原理", labelEn: "I want to explain the principle" },
      { key: "D", labelZh: "我想知道人的反应", labelEn: "I want to know how people react" },
    ],
  },
  {
    id: 6,
    promptZh: "你得到一个神秘按钮。",
    promptEn: "You find a mysterious button.",
    options: [
      { key: "A", labelZh: "按", labelEn: "Press it" },
      { key: "B", labelZh: "研究", labelEn: "Study it" },
      { key: "C", labelZh: "推理", labelEn: "Reason about it" },
      { key: "D", labelZh: "调查", labelEn: "Investigate around it" },
    ],
  },
  {
    id: 7,
    promptZh: "哪句话最像你？",
    promptEn: "Which line sounds most like you?",
    options: [
      { key: "A", labelZh: "未知值得探索", labelEn: "The unknown is worth exploring" },
      { key: "B", labelZh: "创造改变世界", labelEn: "Creation changes the world" },
      { key: "C", labelZh: "真理经得起推敲", labelEn: "Truth survives every question" },
      { key: "D", labelZh: "人性塑造文明", labelEn: "Humanity shapes civilization" },
    ],
  },
];

/** Tie-break follows the exploration cycle: Wonder → Reason → Create → Insight */
const TIE_BREAK_ORDER: CollegeId[] = ["astrae", "logia", "ferrum", "nereon"];

export function isCeremonyChoice(value: string): value is CeremonyChoice {
  return value === "A" || value === "B" || value === "C" || value === "D";
}

export function scoreCeremonyAnswers(
  answers: CeremonyChoice[]
): CollegeId | null {
  if (answers.length !== CEREMONY_QUESTION_COUNT) return null;
  if (!answers.every(isCeremonyChoice)) return null;

  const scores: Record<CollegeId, number> = {
    astrae: 0,
    ferrum: 0,
    logia: 0,
    nereon: 0,
  };

  for (const answer of answers) {
    scores[CHOICE_TO_COLLEGE[answer]] += 1;
  }

  let best = TIE_BREAK_ORDER[0];
  let bestScore = -1;
  for (const collegeId of TIE_BREAK_ORDER) {
    if (scores[collegeId] > bestScore) {
      bestScore = scores[collegeId];
      best = collegeId;
    }
  }

  return best;
}
