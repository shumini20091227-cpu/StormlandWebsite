#!/usr/bin/env python3
"""Merge extracted illustration blocks with existing article text and emit TS."""

from __future__ import annotations

import json
import re
from pathlib import Path

WEBSITE = Path("/Users/minnie/Library/Mobile Documents/com~apple~CloudDocs/stromlands/website")
ARTICLES_TS = WEBSITE / "src/data/articles.ts"
BLOCKS_JSON = WEBSITE / "scripts/article-blocks.json"


def ts_string(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def merge_blocks(extracted: list[dict], paragraphs: list[str]) -> list[dict]:
    merged: list[dict] = []
    para_i = 0
    for block in extracted:
        if block["type"] == "image":
            merged.append(block)
        else:
            text = paragraphs[para_i] if para_i < len(paragraphs) else block["text"]
            merged.append({"type": "paragraph", "text": text})
            para_i += 1
    while para_i < len(paragraphs):
        merged.append({"type": "paragraph", "text": paragraphs[para_i]})
        para_i += 1
    return merged


def render_blocks(blocks: list[dict], indent: str = "      ") -> str:
    lines: list[str] = ["content: ["]
    for block in blocks:
        if block["type"] == "image":
            lines.append(f'{indent}{{ type: "image", src: {ts_string(block["src"])} }},')
        else:
            lines.append(
                f'{indent}{{ type: "paragraph", text: {ts_string(block["text"])} }},'
            )
    lines.append("    ],")
    return "\n".join(lines)


def extract_paragraphs_from_ts(ts: str, slug: str) -> list[str]:
    pattern = rf'slug: "{re.escape(slug)}".*?content: \[(.*?)\],\s*\n\s*authorSlug'
    match = re.search(pattern, ts, re.DOTALL)
    if not match:
        raise ValueError(f"Could not find content for {slug}")
    content = match.group(1)
    return [json.loads(m.group(0)) for m in re.finditer(r'"(?:\\.|[^"\\])*"', content)]


def main() -> None:
    ts = ARTICLES_TS.read_text(encoding="utf-8")
    blocks_data = json.loads(BLOCKS_JSON.read_text(encoding="utf-8"))

    slugs = re.findall(r'slug: "([^"]+)"', ts)
    for slug in slugs:
        paragraphs = extract_paragraphs_from_ts(ts, slug)

        extracted = blocks_data.get(slug, [])
        if not extracted or not any(b["type"] == "image" for b in extracted):
            merged = [{"type": "paragraph", "text": p} for p in paragraphs]
        else:
            merged = merge_blocks(extracted, paragraphs)

        pattern = rf'slug: "{re.escape(slug)}".*?content: \[(.*?)\],\s*\n\s*authorSlug'
        match = re.search(pattern, ts, re.DOTALL)
        assert match
        old = match.group(0)
        new_content = render_blocks(merged)
        new = re.sub(
            r"content: \[.*?\],",
            new_content,
            old,
            count=1,
            flags=re.DOTALL,
        )
        ts = ts.replace(old, new, 1)
        img_count = sum(1 for b in merged if b["type"] == "image")
        print(f"{slug}: {len(paragraphs)} paragraphs, {img_count} images, {len(merged)} blocks")

    if 'content: string[]' not in ts:
        ts = ts.replace(
            "content: string[];",
            "content: ArticleBlock[];",
            1,
        )
        ts = ts.replace(
            "export interface Article {",
            'export type ArticleBlock =\n  | { type: "paragraph"; text: string }\n  | { type: "image"; src: string; alt?: string };\n\nexport interface Article {',
            1,
        )

    ARTICLES_TS.write_text(ts, encoding="utf-8")


if __name__ == "__main__":
    main()
