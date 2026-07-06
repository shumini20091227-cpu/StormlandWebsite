import type { Locale } from "@/i18n/config";

export type AuthorRole = "writer" | "illustrator";

export interface Author {
  slug: string;
  name: string;
  nameEn: string;
  role: AuthorRole;
  fields: string[];
  fieldsEn: string[];
  bio: string;
  bioEn: string;
  avatar?: string;
  highlights?: string[];
  highlightsEn?: string[];
}

export const writers: Author[] = [
  {
    slug: "wayne-yu",
    name: "Wayne Yu",
    nameEn: "Wayne Yu",
    role: "writer",
    avatar: "/authors/wayne-yu.png",
    fields: ["物理学"],
    fieldsEn: ["Physics"],
    bio: "",
    bioEn: "",
    highlights: [
      "AP 物理 1、AP 物理 C 电磁学 5 分",
      "物理碗金奖",
      "英国物理测评全球金奖",
      "AMC 12 全球前 5%",
      "托福 109",
    ],
    highlightsEn: [
      "AP Physics 1 & AP Physics C: E&M — score 5",
      "Physics Bowl — Gold",
      "British Physics Olympiad — Global Gold",
      "AMC 12 — top 5% worldwide",
      "TOEFL 109",
    ],
  },
  {
    slug: "minnie-shu",
    name: "Minnie Shu",
    nameEn: "Minnie Shu",
    role: "writer",
    avatar: "/authors/minnie-shu.png",
    fields: ["物理", "工程"],
    fieldsEn: ["Physics", "Engineering"],
    bio: "",
    bioEn: "",
    highlights: [
      "物理碗超级金奖",
      "1 篇机械工程相关论文发表",
      "机械工程科研成绩 A",
    ],
    highlightsEn: [
      "Physics Bowl — Super Gold",
      "Published paper in mechanical engineering",
      "Mechanical engineering research grade A",
    ],
  },
  {
    slug: "divya-dai",
    name: "Divya Dai",
    nameEn: "Divya Dai",
    role: "writer",
    avatar: "/authors/divya-dai.png",
    fields: ["经济学"],
    fieldsEn: ["Economics"],
    bio: "",
    bioEn: "",
    highlights: ["NEC 全美经济学挑战赛西南地区 No.1", "担任本组组长"],
    highlightsEn: [
      "NEC National Economics Challenge — Southwest China No. 1",
      "Team leader",
    ],
  },
  {
    slug: "ruby-ren",
    name: "Ruby Ren",
    nameEn: "Ruby Ren",
    role: "writer",
    avatar: "/authors/ruby-ren.png",
    fields: ["心理学"],
    fieldsEn: ["Psychology"],
    bio: "",
    bioEn: "",
    highlights: ["心理学爱好者", "心理社核心成员"],
    highlightsEn: ["Psychology enthusiast", "Core member of psychology club"],
  },
  {
    slug: "zihan-li",
    name: "Zihan Li",
    nameEn: "Zihan Li",
    role: "writer",
    fields: ["文学", "哲学"],
    fieldsEn: ["Literature", "Philosophy"],
    bio: "",
    bioEn: "",
  },
  {
    slug: "ziyue-zhang",
    name: "Ziyue Zhang",
    nameEn: "Ziyue Zhang",
    role: "writer",
    fields: ["地理"],
    fieldsEn: ["Geography"],
    bio: "",
    bioEn: "",
  },
  {
    slug: "meihua-li",
    name: "Meihua Li",
    nameEn: "Meihua Li",
    role: "writer",
    avatar: "/authors/meihua-li.png",
    fields: ["生物"],
    fieldsEn: ["Biology"],
    bio: "",
    bioEn: "",
  },
];

export const illustrators: Author[] = [
  {
    slug: "sylvia-shi",
    name: "Sylvia Shi",
    nameEn: "Sylvia Shi",
    role: "illustrator",
    avatar: "/authors/sylvia-shi.png",
    fields: [],
    fieldsEn: [],
    bio: "",
    bioEn: "",
  },
  {
    slug: "jamie-zhang",
    name: "Jamie Zhang",
    nameEn: "Jamie Zhang",
    role: "illustrator",
    avatar: "/authors/jamie-zhang.png",
    fields: [],
    fieldsEn: [],
    bio: "",
    bioEn: "",
  },
  {
    slug: "yuki-wen",
    name: "Yuki Wen",
    nameEn: "Yuki Wen",
    role: "illustrator",
    avatar: "/authors/yuki-wen.png",
    fields: [],
    fieldsEn: [],
    bio: "",
    bioEn: "",
  },
];

export const allAuthors: Author[] = [...writers, ...illustrators];

export function getAuthorBySlug(slug: string): Author | undefined {
  return allAuthors.find((a) => a.slug === slug);
}

export function getWriters(): Author[] {
  return writers;
}

export function getIllustrators(): Author[] {
  return illustrators;
}

export function getAuthorFieldsLabel(author: Author, locale: Locale): string {
  const fields = locale === "en" ? author.fieldsEn : author.fields;
  return fields.join(" · ");
}

export function getAuthorHighlights(author: Author, locale: Locale): string[] | undefined {
  if (locale === "en") {
    return author.highlightsEn ?? author.highlights;
  }
  return author.highlights;
}
