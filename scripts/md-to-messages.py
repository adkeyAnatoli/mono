#!/usr/bin/env python3
"""Parse bilingual content MD → messages/fr-FR.json + messages/en.json"""
from __future__ import annotations

import json
import re
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
MD_PATH = next(PROJECT.glob("casino sans *fr+en*(1).md"))
OUT_DIR = PROJECT / "messages"

PAGE_MAP = {
    "MAIN": ("homePage", "metaData", "home"),
    "ACCUEIL": ("homePage", "metaData", "home"),
    "ABOUT": ("aboutUs", "aboutUsMeta", "legal"),
    "À PROPOS": ("aboutUs", "aboutUsMeta", "legal"),
    "FAQ": ("faqPage", "faqPageMeta", "faq"),
    "FAQ (FR)": ("faqPage", "faqPageMeta", "faq"),
    "TERMS": ("termsAndConditions", "termsAndConditionsMeta", "legal"),
    "CONDITIONS D’UTILISATION (FR)": (
        "termsAndConditions",
        "termsAndConditionsMeta",
        "legal",
    ),
    "CONDITIONS D'UTILISATION (FR)": (
        "termsAndConditions",
        "termsAndConditionsMeta",
        "legal",
    ),
    "PRIVACY": ("privacyPolicy", "privacyPolicyMeta", "legal"),
    "CONFIDENTIALITÉ": ("privacyPolicy", "privacyPolicyMeta", "legal"),
}


def normalize(s: str) -> str:
    return (
        s.replace("\\+", "+")
        .replace("\\-", "-")
        .replace("\\|", "|")
        .replace("\\.", ".")
        .replace("\u202f", " ")
        .replace("\u00a0", " ")
        .strip()
    )


def parse_table(lines: list[str], start: int) -> tuple[dict | None, int]:
    rows = []
    i = start
    while i < len(lines) and lines[i].strip().startswith("|"):
        row = [normalize(c) for c in lines[i].strip().strip("|").split("|")]
        # skip separator
        if all(re.fullmatch(r":?-{3,}:?", c.replace(" ", "")) for c in row):
            i += 1
            continue
        rows.append(row)
        i += 1
    if len(rows) < 2:
        return None, start + 1
    return {"type": "table", "headers": rows[0], "rows": rows[1:]}, i


def parse_list(lines: list[str], start: int, ordered: bool) -> tuple[dict, int]:
    items = []
    i = start
    pattern = re.compile(r"^\d+\.\s+" if ordered else r"^\*\s+")
    while i < len(lines):
        line = lines[i].rstrip()
        if not pattern.match(line.strip()):
            break
        items.append(normalize(pattern.sub("", line.strip()).rstrip("  ")))
        i += 1
    return {
        "type": "list-number" if ordered else "list-dotted",
        "items": items,
    }, i


def nodes_from_block(text: str) -> list[dict]:
    lines = text.splitlines()
    items: list[dict] = []
    i = 0
    while i < len(lines):
        raw = lines[i]
        line = raw.strip()
        if not line:
            i += 1
            continue
        if line.startswith("|"):
            table, ni = parse_table(lines, i)
            if table:
                items.append(table)
                i = ni
                continue
        if re.match(r"^\*\s+", line):
            lst, ni = parse_list(lines, i, False)
            items.append(lst)
            i = ni
            continue
        if re.match(r"^\d+\.\s+", line):
            lst, ni = parse_list(lines, i, True)
            items.append(lst)
            i = ni
            continue
        if line.startswith("### "):
            items.append(
                {
                    "type": "heading",
                    "level": 3,
                    "text": normalize(re.sub(r"^###\s*(H3:\s*)?", "", line, flags=re.I)),
                }
            )
            i += 1
            continue
        if line.startswith("## "):
            # shouldn't appear inside section body often, treat as h2 heading
            items.append(
                {
                    "type": "heading",
                    "level": 2,
                    "text": normalize(re.sub(r"^##\s*(H2:\s*)?", "", line, flags=re.I)),
                }
            )
            i += 1
            continue
        # paragraph: gather until blank
        buf = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith(
            ("#", "|", "*", "1.", "2.", "3.", "4.", "5.", "6.", "7.", "8.", "9.")
        ):
            # numbered list start handled above; soft-continue paragraph lines
            if re.match(r"^\d+\.\s+", lines[i].strip()) or re.match(
                r"^\*\s+", lines[i].strip()
            ):
                break
            if lines[i].strip().startswith("|"):
                break
            if lines[i].strip().startswith("#"):
                break
            buf.append(lines[i].strip())
            i += 1
        para = normalize(" ".join(buf))
        if para and not para.startswith("Table "):
            # keep "Table N. note" as paragraph too — actually include all
            items.append({"type": "paragraph", "text": para})
        elif para:
            items.append({"type": "paragraph", "text": para})
    return items


def parse_page(body: str, kind: str) -> dict:
    lines = body.splitlines()
    title_tag = ""
    meta_desc = ""
    h1 = ""
    intro_lines: list[str] = []
    sections: list[dict] = []
    current: dict | None = None
    phase = "pre"
    i = 0

    while i < len(lines):
        line = lines[i]
        s = line.strip()

        # Title / meta (with or without bold)
        m = re.match(r"^\*?\*?Title tag:\*?\*?\s*(.+)$", s, re.I)
        if m:
            title_tag = normalize(m.group(1))
            i += 1
            continue
        m = re.match(r"^\*?\*?Meta description:\*?\*?\s*(.+)$", s, re.I)
        if m:
            meta_desc = normalize(m.group(1))
            i += 1
            continue

        if s.startswith("# ") and not s.startswith("## "):
            h1 = normalize(re.sub(r"^#\s*(H1:\s*)?", "", s, flags=re.I))
            phase = "intro"
            i += 1
            continue

        if s.startswith("## "):
            heading = normalize(re.sub(r"^##\s*(H2:\s*)?", "", s, flags=re.I))
            current = {"heading": heading, "lines": []}
            sections.append(current)
            phase = "section"
            i += 1
            continue

        if phase == "intro":
            intro_lines.append(line)
        elif phase == "section" and current is not None:
            current["lines"].append(line)
        i += 1

    content = nodes_from_block("\n".join(intro_lines))
    mapped = [
        {"heading": s["heading"], "content": nodes_from_block("\n".join(s["lines"]))}
        for s in sections
    ]

    faq = None
    if kind == "faq":
        faq = []
        for section in mapped:
            q = None
            answers: list[dict] = []

            def flush():
                nonlocal q, answers
                if q is None:
                    return
                parts = []
                for it in answers:
                    if it["type"] == "paragraph":
                        parts.append(it["text"])
                    elif it["type"] in ("list-dotted", "list-number"):
                        parts.append("\n".join(f"• {x}" for x in it["items"]))
                faq.append({"title": q, "text": "\n\n".join(parts)})
                q = None
                answers = []

            for it in section["content"]:
                if it["type"] == "heading":
                    flush()
                    q = it["text"]
                else:
                    answers.append(it)
            flush()

    return {
        "meta": {"title": title_tag or h1, "description": meta_desc},
        "body": {
            "title": h1,
            "content": content,
            "sections": [] if kind == "faq" else mapped,
            **({"faq": faq} if kind == "faq" else {}),
        },
    }


def split_pages(raw: str) -> list[dict]:
    raw = re.sub(r"^Title tag:", "**Title tag:**", raw, flags=re.M)
    matches = list(re.finditer(r"^# PAGE \d+ — (.+)\s*$", raw, re.M))
    pages = []
    for idx, m in enumerate(matches):
        name = m.group(1).strip()
        start = m.end()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else len(raw)
        locale = "en" if idx < 5 else "fr-FR"
        pages.append(
            {"name": name, "body": raw[start:end].strip(), "locale": locale, "index": idx}
        )
    return pages


def resolve_map(name: str):
    if name in PAGE_MAP:
        return PAGE_MAP[name]
    for k, v in PAGE_MAP.items():
        if k.lower() in name.lower() or name.lower() in k.lower():
            return v
    # fuzzy
    upper = name.upper()
    if "ACCUEIL" in upper or upper == "MAIN":
        return PAGE_MAP["MAIN"]
    if "PROPOS" in upper or upper == "ABOUT":
        return PAGE_MAP["ABOUT"]
    if "FAQ" in upper:
        return PAGE_MAP["FAQ"]
    if "CONDITION" in upper or upper == "TERMS":
        return PAGE_MAP["TERMS"]
    if "CONFIDENT" in upper or upper == "PRIVACY":
        return PAGE_MAP["PRIVACY"]
    return None


def base_ui(locale: str) -> dict:
    is_fr = locale == "fr-FR"
    return {
        "LanguageSelect": {"french": "FR", "english": "EN"},
        "footer": {
            "title": "casino sans vérification",
            "about": "À propos" if is_fr else "About",
            "faq": "FAQ",
            "terms": "Conditions" if is_fr else "Terms",
            "privacy": "Confidentialité" if is_fr else "Privacy",
        },
        "header_section": {"playNow": "Jouer" if is_fr else "Play Now"},
        "notFoundPage": {
            "title": "Page introuvable" if is_fr else "Page not found",
            "description": (
                "La page demandée n’existe pas."
                if is_fr
                else "The page you requested does not exist."
            ),
            "home": "Accueil" if is_fr else "Home",
        },
    }


def main():
    raw = MD_PATH.read_text(encoding="utf-8")
    pages = split_pages(raw)
    by_locale = {"en": base_ui("en"), "fr-FR": base_ui("fr-FR")}

    for page in pages:
        cfg = resolve_map(page["name"])
        if not cfg:
            print("Unknown page", page["name"])
            continue
        body_ns, meta_ns, kind = cfg
        parsed = parse_page(page["body"], kind)
        bag = by_locale[page["locale"]]
        bag[meta_ns] = {
            "title": parsed["meta"]["title"],
            "description": parsed["meta"]["description"],
        }
        bag[body_ns] = {
            "title": parsed["body"]["title"],
            "content": parsed["body"]["content"],
            "sections": parsed["body"]["sections"],
        }
        if "faq" in parsed["body"]:
            bag[body_ns]["faq"] = parsed["body"]["faq"]
        print(
            f"OK {page['locale']} {page['name']} → {body_ns} "
            f"(sections={len(parsed['body']['sections'])}, "
            f"faq={len(parsed['body'].get('faq') or [])})"
        )

    OUT_DIR.mkdir(exist_ok=True)
    for locale, data in by_locale.items():
        out = OUT_DIR / f"{locale}.json"
        out.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("Wrote", out)


if __name__ == "__main__":
    main()
