# Stormlands 科普网站

参考 [Scientific American](https://www.scientificamerican.com) 的杂志式布局，以**火柴人插画**为视觉风格的科普写作组织网站。

## 本地运行

```bash
cd website
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 结构

- **首页** — 精选封面故事、最新文章网格、侧边栏、栏目导航
- **全部文章** — `/articles`
- **文章详情** — `/articles/[slug]`
- **栏目** — `/topics/物理` 等七个主题
- **关于我们** — `/about`

## 内容

示例文章基于工作区内的科普 docx 主题（飓风、绿眼睛逻辑、墨菲定律等）。正文与插画可在 `src/data/articles.ts` 中编辑，或后续接入 CMS。

## 技术栈

Next.js 16 · TypeScript · Tailwind CSS 4 · Noto 中文字体
