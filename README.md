# Stormlands 科普网站

参考 [Scientific American](https://www.scientificamerican.com) 的杂志式布局，以**火柴人插画**为视觉风格的科普写作组织网站。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 结构

- **首页** — 群岛地图、订阅通讯
- **全部文章** — `/articles`
- **文章详情** — `/articles/[slug]`
- **栏目** — `/sections/[section]`
- **关于我们** — `/about`
- **成就 / 分院** — `/achievements`、`/ceremony`

## 内容

示例文章基于工作区内的科普 docx 主题（飓风、绿眼睛逻辑、墨菲定律等）。正文与插画可在 `src/data/articles.ts` 中编辑，或后续接入 CMS。

## 技术栈

Next.js 16 · TypeScript · Tailwind CSS 4 · Noto 中文字体

## 环境变量

复制 `.env.example` 为 `.env.local`，配置 `SESSION_SECRET` 和 Gmail SMTP（订阅邮件）。
