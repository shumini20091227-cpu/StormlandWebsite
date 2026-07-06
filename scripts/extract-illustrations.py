#!/usr/bin/env python3
"""Extract illustrations from docx files and build ordered content blocks."""

from __future__ import annotations

import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

BASE = Path("/Users/minnie/Library/Mobile Documents/com~apple~CloudDocs/stromlands")
WEBSITE = BASE / "website"
PUBLIC = WEBSITE / "public" / "articles"
SCRIPTS = WEBSITE / "scripts"

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"

DOC_MAP: dict[str, str] = {
    "circular-motion": "余论物理——圆周运动.docx",
    "green-eyes-logic": "绿眼睛——逻辑学.docx",
    "bird-evolution-biomimicry": "舒米妮仿生——鸟类进化.docx",
    "prisoners-dilemma": "Divya经济——囚徒困境.docx",
    "conformity-psychology": "Ruby心理学——从众心理实验.docx",
    "price-discrimination": "价格歧视.docx",
    "squirting-cucumber": "喷瓜.docx",
    "memory-deletion": "记忆可删，你删痛苦，还是连快乐一同抹去？.docx",
    "murphys-law": "墨菲定律.docx",
    "be-unique-star": "如何证明我并非唯一的真人.docx",
    "drain-earth-water": "如果把地球上的水抽干.docx",
}

SKIP_BY_SLUG: dict[str, list[str]] = {
    "circular-motion": [r"^G\d+", r"^Q：", r"^甩书包"],
    "green-eyes-logic": [r"^作者：", r"^插画：", r"^一百个逻辑学家的绿眼睛$"],
    "bird-evolution-biomimicry": [r"^Minnie Shu$", r"^飞向蓝天的恐龙$"],
    "prisoners-dilemma": [r"^Divya Dai$", r"^囚徒困境", r"^好了，现在", r"^答案在下一期"],
    "conformity-psychology": [r"^G\d+", r"^做独一无二的星星$"],
    "price-discrimination": [r"^作者：", r"^插画：", r"^价格歧视$", r"^Q："],
    "memory-deletion": [r"^高一", r"^记忆可删"],
    "murphys-law": [r"^倒霉只是主观视角$", r"^----墨菲", r"^作者："],
    "be-unique-star": [r"^如何证明我并非唯一的真人$"],
    "drain-earth-water": [
        r"^如果把地球上的",
        r"^一、",
        r"^二、",
        r"^三、",
        r"^关于影响$",
        r"^￼$",
    ],
}


def should_skip(text: str, slug: str) -> bool:
    text = text.strip()
    if not text:
        return True
    for pattern in SKIP_BY_SLUG.get(slug, []):
        if re.search(pattern, text):
            return True
    return False


def get_rels(z: zipfile.ZipFile) -> dict[str, str]:
    rels_root = ET.fromstring(z.read("word/_rels/document.xml.rels"))
    return {
        rel.get("Id"): rel.get("Target")
        for rel in rels_root
        if rel.get("Id") and rel.get("Target")
    }


def media_path(rels: dict[str, str], rid: str) -> str | None:
    target = rels.get(rid)
    if not target:
        return None
    if target.startswith("/"):
        target = target.lstrip("/")
    if not target.startswith("word/"):
        target = "word/" + target.replace("../", "")
    return target


def parse_paragraph_items(p: ET.Element) -> list[tuple[str, str]]:
    items: list[tuple[str, str]] = []
    for child in p:
        tag = child.tag.split("}")[-1]
        if tag != "r":
            continue
        text = ""
        embeds: list[str] = []
        for sub in child.iter():
            st = sub.tag.split("}")[-1]
            if st == "t":
                if sub.text:
                    text += sub.text
                if sub.tail:
                    text += sub.tail
            elif st == "blip":
                e = sub.get(R + "embed")
                if e:
                    embeds.append(e)
            elif st == "imagedata":
                e = sub.get(R + "id")
                if e:
                    embeds.append(e)
        if text:
            items.append(("text", text))
        for e in embeds:
            items.append(("image", e))
    return items


def extract_blocks(slug: str, docx_name: str) -> list[dict]:
    path = BASE / docx_name
    if not path.exists():
        return []

    blocks: list[dict] = []
    image_index = 0

    out_dir = PUBLIC / slug
    out_dir.mkdir(parents=True, exist_ok=True)

    def flush_text(text: str) -> None:
        text = text.strip()
        if text and not should_skip(text, slug):
            blocks.append({"type": "paragraph", "text": text})

    def save_image(rid: str) -> None:
        nonlocal image_index
        image_index += 1
        media = media_path(rels, rid)
        if not media or media not in z.namelist():
            return
        ext = Path(media).suffix.lower() or ".png"
        filename = f"{image_index:02d}{ext}"
        dest = out_dir / filename
        dest.write_bytes(z.read(media))
        blocks.append(
            {
                "type": "image",
                "src": f"/articles/{slug}/{filename}",
            }
        )

    with zipfile.ZipFile(path) as z:
        rels = get_rels(z)
        root = ET.fromstring(z.read("word/document.xml"))
        body = root.find(W + "body")
        if body is None:
            return []

        for child in body:
            tag = child.tag.split("}")[-1]
            if tag == "p":
                items = parse_paragraph_items(child)
            elif tag == "tbl":
                items = []
                for p in child.iter(W + "p"):
                    items.extend(parse_paragraph_items(p))
            else:
                continue

            buffer = ""
            for kind, value in items:
                if kind == "text":
                    buffer += value
                else:
                    flush_text(buffer)
                    buffer = ""
                    save_image(value)
            flush_text(buffer)

    return blocks


def main() -> None:
    result: dict[str, list[dict]] = {}
    summary: dict[str, int] = {}

    for slug, docx_name in DOC_MAP.items():
        blocks = extract_blocks(slug, docx_name)
        result[slug] = blocks
        summary[slug] = sum(1 for b in blocks if b["type"] == "image")

    output = SCRIPTS / "article-blocks.json"
    output.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")

    print("Extracted illustrations:")
    for slug, count in summary.items():
        print(f"  {slug}: {count} images, {len(result[slug])} blocks")


if __name__ == "__main__":
    main()
