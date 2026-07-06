import Image from "next/image";
import type { ArticleBlock } from "@/data/articles";

export function ArticleContent({ blocks }: { blocks: ArticleBlock[] }) {
  let paragraphIndex = 0;

  return (
    <div className="prose-article">
      {blocks.map((block, i) => {
        if (block.type === "image") {
          return (
            <figure key={i} className="article-figure">
              <Image
                src={block.src}
                alt={block.alt ?? ""}
                width={960}
                height={720}
                className="article-figure-image"
                sizes="(max-width: 768px) 100vw, 720px"
              />
            </figure>
          );
        }

        const isFirstParagraph = paragraphIndex === 0;
        paragraphIndex += 1;

        return (
          <p key={i} className={isFirstParagraph ? "article-lead" : undefined}>
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
